#define UNICODE
#define _UNICODE
#define NOMINMAX
#include <windows.h>
#include <shlobj.h>
#include <string>
#include <vector>
#include <atomic>
#include <new>
#include <cwctype>
#include <algorithm>

static HMODULE module;
static std::atomic<long> objects{0};
static const CLSID menuId = {0x294a6307,0x6339,0x4db7,{0x9b,0x86,0x26,0x36,0x37,0xd2,0x46,0xe9}};
using Text=std::wstring;
struct Target { const wchar_t *id, *title; };
static Text group(const Text& name) {
    auto dot=name.find_last_of(L'.');
    if(dot==Text::npos)return {};
    Text e=name.substr(dot+1);
    std::transform(e.begin(),e.end(),e.begin(),[](wchar_t c){return wchar_t(towlower(c));});
    if(e==L"png"||e==L"jpg"||e==L"jpeg"||e==L"avif"||e==L"webp")return L"image";
    if(e==L"pdf"||e==L"docx"||e==L"xlsx"||e==L"pptx")return e;
    return {};
}
static std::vector<Target> targets(const std::vector<Text>& files) {
    if(files.empty()||files.size()>256)return {};
    auto g=group(files[0]);
    for(auto& file:files)if(group(file)!=g||file.find(L'"')!=Text::npos)return {};
    if(g==L"image")return {{L"image-jpg",L"JPG"},{L"image-png",L"PNG"},{L"image-webp",L"WebP"},{L"image-avif",L"AVIF"},{L"image-pdf",L"PDF"}};
    if(g==L"pdf")return {{L"pdf-word",L"Word (.docx)"},{L"pdf-jpg",L"JPG"},{L"pdf-text",L"TXT"}};
    if(g==L"docx")return {{L"word-pdf",L"PDF"},{L"word-text",L"TXT"}};
    if(g==L"xlsx")return {{L"excel-pdf",L"PDF"}};
    if(g==L"pptx")return {{L"slides-pdf",L"PDF"},{L"slides-img",L"JPG"}};
    return {};
}

class Menu final: public IShellExtInit, public IContextMenu {
    std::atomic<ULONG> refs{1};
    std::vector<Text> files;
    std::vector<Target> options;
public:
    Menu(){++objects;}
    ~Menu(){--objects;}
    HRESULT STDMETHODCALLTYPE QueryInterface(REFIID id,void** out) override {
        if(!out)return E_POINTER;
        *out=nullptr;
        if(id==IID_IUnknown||id==IID_IShellExtInit)*out=static_cast<IShellExtInit*>(this);
        else if(id==IID_IContextMenu)*out=static_cast<IContextMenu*>(this);
        else return E_NOINTERFACE;
        AddRef();return S_OK;
    }
    ULONG STDMETHODCALLTYPE AddRef() override {return ++refs;}
    ULONG STDMETHODCALLTYPE Release() override {auto n=--refs;if(!n)delete this;return n;}
    HRESULT STDMETHODCALLTYPE Initialize(PCIDLIST_ABSOLUTE,IDataObject* data,HKEY) override {
        files.clear(); options.clear();
        FORMATETC fmt={CF_HDROP,nullptr,DVASPECT_CONTENT,-1,TYMED_HGLOBAL};
        STGMEDIUM st{};
        if(!data||FAILED(data->GetData(&fmt,&st)))return E_INVALIDARG;
        try {
            auto drop=reinterpret_cast<HDROP>(st.hGlobal);
            UINT count=DragQueryFileW(drop,0xffffffff,nullptr,0);
            if(count<=256) for(UINT i=0;i<count;i++){
                UINT len=DragQueryFileW(drop,i,nullptr,0);
                Text path(len+1,0);
                if(!len||DragQueryFileW(drop,i,path.data(),len+1)!=len){files.clear();break;}
                path.resize(len);
                files.push_back(std::move(path));
            }
            options=targets(files);
        } catch(...){ReleaseStgMedium(&st);return E_OUTOFMEMORY;}
        ReleaseStgMedium(&st);return S_OK;
    }
    HRESULT STDMETHODCALLTYPE QueryContextMenu(HMENU parent,UINT pos,UINT first,UINT last,UINT flags) override {
        if(options.empty()||(flags&CMF_DEFAULTONLY)||last<first||options.size()>last-first+1)return S_OK;
        HMENU sub=CreatePopupMenu();
        if(!sub)return E_FAIL;
        UINT n=0;
        for(auto& opt:options)if(!AppendMenuW(sub,MF_STRING,first+n++,opt.title)){DestroyMenu(sub);return E_FAIL;}
        if(!InsertMenuW(parent,pos,MF_BYPOSITION|MF_POPUP,reinterpret_cast<UINT_PTR>(sub),L"Versa")){DestroyMenu(sub);return E_FAIL;}
        return MAKE_HRESULT(SEVERITY_SUCCESS,0,n);
    }
    HRESULT STDMETHODCALLTYPE InvokeCommand(CMINVOKECOMMANDINFO *info) override {
        if(!info||!IS_INTRESOURCE(info->lpVerb)||LOWORD(info->lpVerb)>=options.size())return E_INVALIDARG;
        try {
            wchar_t buf[32768];
            auto count=GetModuleFileNameW(module,buf,32768);
            if(!count||count>=32768)return E_FAIL;
            Text dll(buf);
            Text exe=dll.substr(0,dll.find_last_of(L'\\')+1)+L"versa-desktop.exe";
            Text args=L"\""+exe+L"\" --quick "+options[LOWORD(info->lpVerb)].id;
            for(const auto& file:files)args+=L" \""+file+L"\"";
            if(args.size()>=32767)return HRESULT_FROM_WIN32(ERROR_FILENAME_EXCED_RANGE);
            STARTUPINFOW si{};si.cb=sizeof(si);
            PROCESS_INFORMATION pi{};
            if(!CreateProcessW(exe.c_str(),args.data(),nullptr,nullptr,FALSE,0,nullptr,nullptr,&si,&pi))return HRESULT_FROM_WIN32(GetLastError());
            CloseHandle(pi.hThread);CloseHandle(pi.hProcess);return S_OK;
        } catch(...){return E_OUTOFMEMORY;}
    }
    HRESULT STDMETHODCALLTYPE GetCommandString(UINT_PTR,UINT,UINT*,LPSTR,UINT) override {return E_NOTIMPL;}
};
class Factory final: public IClassFactory {
    std::atomic<ULONG> refs{1};
public:
    Factory(){++objects;}
    ~Factory(){--objects;}
    HRESULT STDMETHODCALLTYPE QueryInterface(REFIID id,void** out) override {
        if(!out)return E_POINTER;
        *out=nullptr;
        if(id!=IID_IUnknown&&id!=IID_IClassFactory)return E_NOINTERFACE;
        *out=static_cast<IClassFactory*>(this);AddRef();return S_OK;
    }
    ULONG STDMETHODCALLTYPE AddRef() override {return ++refs;}
    ULONG STDMETHODCALLTYPE Release() override {auto n=--refs;if(!n)delete this;return n;}
    HRESULT STDMETHODCALLTYPE CreateInstance(IUnknown *outer,REFIID id,void** out) override {
        if(outer)return CLASS_E_NOAGGREGATION;
        auto *item=new(std::nothrow) Menu;
        if(!item)return E_OUTOFMEMORY;
        HRESULT hr=item->QueryInterface(id,out);item->Release();return hr;
    }
    HRESULT STDMETHODCALLTYPE LockServer(BOOL lock) override {objects+=lock?1:-1;return S_OK;}
};
BOOL WINAPI DllMain(HINSTANCE instance,DWORD reason,LPVOID){if(reason==DLL_PROCESS_ATTACH)module=instance;return TRUE;}
#pragma comment(linker, "/EXPORT:DllGetClassObject")
#pragma comment(linker, "/EXPORT:DllCanUnloadNow")
STDAPI DllGetClassObject(REFCLSID id,REFIID iid,void** out){
    if(id!=menuId)return CLASS_E_CLASSNOTAVAILABLE;
    auto *factory=new(std::nothrow) Factory;
    if(!factory)return E_OUTOFMEMORY;
    HRESULT hr=factory->QueryInterface(iid,out);factory->Release();return hr;
}
STDAPI DllCanUnloadNow(){return objects==0?S_OK:S_FALSE;}
#ifdef TEST_MENU
#include <cassert>
int main(){
    assert(targets({L"a.PNG",L"b.JPeg"}).size()==5);
    assert(targets({L"a.docx",L"b.png"}).empty());
    assert(targets({L"a.mp4"}).empty());
    assert(targets(std::vector<Text>(256,L"a.pdf")).size()==3);
    assert(targets(std::vector<Text>(257,L"a.pdf")).empty());
    assert(targets({L"book.xlsx"}).size()==1 && targets({L"slides.pptx"}).size()==2);
    IClassFactory *factory=nullptr;
    assert(DllGetClassObject(menuId,IID_PPV_ARGS(&factory))==S_OK);
    IContextMenu *menu=nullptr;
    assert(factory->CreateInstance(nullptr,IID_PPV_ARGS(&menu))==S_OK);
    assert(DllCanUnloadNow()==S_FALSE);
    menu->Release();factory->Release();
    assert(DllCanUnloadNow()==S_OK);
}
#endif