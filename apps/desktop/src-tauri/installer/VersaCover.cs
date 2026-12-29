using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Drawing.Text;

// A margem é gerada a 4x para o NSIS a reduzir ao tamanho real do ecrã.
public static class VersaCover {
    static Color C(string hex) { return ColorTranslator.FromHtml("#" + hex); }
    static void Stroke(Graphics g, string color, float w, params PointF[] points) {
        using (var p = new Pen(C(color), w)) {
            p.StartCap = p.EndCap = LineCap.Round;
            p.LineJoin = LineJoin.Round;
            g.DrawLines(p, points);
        }
    }
    static PointF P(float x,float y) { return new PointF(x,y); }
    public static void Main(string[] args) {
        const int scale=4;
        using (var image=new Bitmap(164*scale,314*scale,PixelFormat.Format24bppRgb))
        using (var g=Graphics.FromImage(image)) {
            g.ScaleTransform(scale,scale);
            g.SmoothingMode=SmoothingMode.AntiAlias;
            g.TextRenderingHint=TextRenderingHint.AntiAliasGridFit;
            g.Clear(C("191A30"));
            using(var grid=new Pen(C("2B2C45"),.45f)) {
                for(int x=0;x<165;x+=12) g.DrawLine(grid,x,0,x,315);
                for(int y=0;y<315;y+=12) g.DrawLine(grid,0,y,165,y);
            }
            Stroke(g,"79383F",1,P(11,0),P(11,314));
            using(var gold=new SolidBrush(C("FFE14D"))) g.FillEllipse(gold,22,37,32,32);
            Stroke(g,"172825",4.5f,P(24,43),P(35,65),P(50,40));
            using(var p=new Pen(C("E8432E"),2.6f))g.DrawArc(p,35,37,19,22,-42,98);
            Stroke(g,"E8432E",2,P(45,54),P(46,59),P(51,58));
            using(var font=new Font("Segoe UI",26,FontStyle.Bold,GraphicsUnit.Pixel))
                g.DrawString("Versa",font,Brushes.White,57,34);
            Stroke(g,"E8432E",2,P(63,71),P(105,69),P(143,70));
            var initial=g.Save();
            g.TranslateTransform(82,164);
            g.RotateTransform(-3.5f);
            using(var shadow=new SolidBrush(Color.FromArgb(115,0,0,0)))
                g.FillRectangle(shadow,-57,-59,122,132);
            using(var paper=new SolidBrush(C("F9F6EC"))) g.FillRectangle(paper,-61,-64,122,128);
            using(var ruled=new Pen(C("D0D8E3"),.65f))
                for(int i=-52;i<56;i+=11)g.DrawLine(ruled,-54,i,54,i);
            string[] colors={"E74730","2D53E5","20A265","FC8F09","FFCF07","B490FF"};
            using(var ink=new Pen(C("191A30"),1.7f)) {
                for(int i=0;i<6;i++) {
                    using(var paper=new SolidBrush(C(colors[i])))g.FillPie(paper,-49,-49,98,98,-120+i*60,60);
                    g.DrawPie(ink,-49,-49,98,98,-120+i*60,60);
                }
                g.FillEllipse(Brushes.White,-20,-20,40,40);
                g.DrawEllipse(ink,-20,-20,40,40);
            }
            Stroke(g,"191A30",1.4f,P(-5,-8),P(1,-8),P(6,-3),P(6,8),P(-5,8),P(-5,-8));
            Stroke(g,"191A30",1.2f,P(1,-8),P(1,-3),P(5,-3));
            Stroke(g,"191A30",1,P(-2,1),P(3,1));
            Stroke(g,"191A30",1,P(-2,4),P(2,4));
            using(var tape=new SolidBrush(Color.FromArgb(215,255,228,84))) {
                g.RotateTransform(-6);
                g.FillRectangle(tape,-52,-73,34,13);
                g.FillRectangle(tape,21,61,33,13);
            }
            g.Restore(initial);
            Stroke(g,"F04A36",2.2f,P(120,251),P(143,270));
            Stroke(g,"F04A36",2.2f,P(119,264),P(144,257));
            Stroke(g,"F04A36",2.2f,P(127,247),P(136,275));
            Stroke(g,"FFE14D",1.8f,P(23,286),P(58,284),P(83,285));
            Stroke(g,"C6A933",.85f,P(25,291),P(72,289));
            image.Save(args[0],ImageFormat.Bmp);
        }
    }
}
