use super::*;

#[derive(Default)]
pub(crate) struct Jobs {
    pending: VecDeque<(String, Vec<PathBuf>)>,
    current: Vec<PathBuf>,
}

fn accepts(recipe: &str, path: &std::path::Path) -> bool {
    let Some(ext) = path.extension().and_then(|s| s.to_str()) else {
        return false;
    };
    match ext.to_ascii_lowercase().as_str() {
        "jpg" | "jpeg" | "png" | "webp" | "avif" => matches!(
            recipe,
            "image-jpg" | "image-png" | "image-webp" | "image-avif" | "image-pdf"
        ),
        "pdf" => matches!(recipe, "pdf-word" | "pdf-jpg" | "pdf-text"),
        "docx" => matches!(recipe, "word-pdf" | "word-text"),
        "xlsx" => recipe == "excel-pdf",
        "pptx" => matches!(recipe, "slides-pdf" | "slides-img"),
        _ => false,
    }
}

pub(crate) fn submit(app: &AppHandle, args: Vec<String>) -> bool {
    if args.get(1).map(String::as_str) != Some("--quick") || !(4..=259).contains(&args.len()) {
        return false;
    }
    let recipe = &args[2];
    let files: Vec<PathBuf> = args[3..].iter().map(PathBuf::from).collect();
    if !files.iter().all(|p| p.is_absolute() && accepts(recipe, p)) {
        return false;
    }
    let state = app.state::<Desktop>();
    let mut jobs = state.quick.lock().expect("quick queue");
    jobs.pending.push_back((recipe.clone(), files));
    state
        .converting
        .lock()
        .expect("conversion lock")
        .insert("quick".into());
    drop(jobs);
    if let Some(w) = app.get_webview_window("quick") {
        let _ = w.show();
        let _ = w.set_focus();
        let _ = w.emit("quick-ready", ());
    }
    true
}

#[tauri::command]
pub(crate) fn quick_batch(
    window: WebviewWindow,
    state: State<'_, Desktop>,
) -> Option<(String, Vec<String>)> {
    if window.label() != "quick" {
        return None;
    }
    let mut jobs = state.quick.lock().ok()?;
    jobs.current.clear();
    state.inputs.lock().ok()?.retain(|_, i| i.window != "quick");
    let (recipe, files) = jobs.pending.pop_front()?;
    let names = files
        .iter()
        .map(|p| {
            p.file_name()
                .unwrap_or_default()
                .to_string_lossy()
                .into_owned()
        })
        .collect();
    jobs.current = files;
    Some((recipe, names))
}

#[tauri::command]
pub(crate) fn quick_source(app: AppHandle, window: WebviewWindow, index: usize) -> Option<Offer> {
    if window.label() != "quick" {
        return None;
    }
    let state = app.state::<Desktop>();
    let path = state.quick.lock().ok()?.current.get(index)?.clone();
    state.inputs.lock().ok()?.retain(|_, i| i.window != "quick");
    Some(record(
        &app,
        "quick",
        &[path],
        PhysicalPosition::new(0., 0.),
        None,
    ))
}

#[tauri::command]
pub(crate) fn quick_done(window: WebviewWindow, state: State<'_, Desktop>, hide: bool) {
    if window.label() != "quick" {
        return;
    }
    let jobs = state.quick.lock().expect("quick queue");
    if jobs.pending.is_empty() && jobs.current.is_empty() {
        state
            .converting
            .lock()
            .expect("conversion lock")
            .remove("quick");
        if hide {
            let _ = window.hide();
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn checks_source_and_recipe() {
        assert!(accepts("image-pdf", "A.JPEG".as_ref()));
        assert!(accepts("excel-pdf", "Book.xlsx".as_ref()));
        assert!(!accepts("word-pdf", "Book.xlsx".as_ref()));
        assert!(!accepts("image-png", "hidden.jpg.exe".as_ref()));
        assert!(!accepts("bogus", "A.png".as_ref()));
    }
}
