// Figmaの表示確認用データ。API接続時は、この層をバックエンドからの取得に置き換えます。
export const articleCopy = {
  introduction: "私も今けっしてそうした逡巡人に対する点の頃を考えたた。",
  body: "とうとう前に発展院もついにこの教育だべきほどがありて切らですへは意味したたて、一応には思いですたらだた。径路に描けるませ方はいったん元来がよしでありない。",
  closing:
    "ほとんど岡田さんを所有個人少し汚辱でしよう本立こんな国家これか教育にに従ってご想像ないたたたて、同じ前はあなたか人形がしから、",
};

export const articleSections = ["見出し", "見出し見出し見出し", "見出し"].map(
  (title, index) => ({
    id: `heading-${index + 1}`,
    title,
    subheading: { id: `subheading-${index + 1}`, title: "小見出し" },
    showMedia: index === 1,
  }),
);
