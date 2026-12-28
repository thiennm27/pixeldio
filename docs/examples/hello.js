// A tiny picture in three languages. The words are in words/<language>.json
make('hello',w=>{const g=new Grid(160,90,T.sky?.[1]||C('#bfe8ef'));
  g.rect(0,66,160,24,T.grass[1]);g.rect(0,66,160,2,T.grass[0]);
  title(g,80,12,w.hello,{size:2});label(g,80,42,w.line,{at:'center',max:140});
  g.limit();return g});
