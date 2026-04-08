// highlight.js — Token-based Swift syntax highlighter

window.highlight = function(code) {
  const KW = new Set('import,struct,var,let,func,return,static,if,else,for,case,enum,class,protocol,extension,private,some,true,false,self,in,@main,@State'.split(','));
  const TP = new Set('View,Color,String,Int,Double,UUID,Bool,State,TabView,NavigationStack,ScrollView,VStack,HStack,ZStack,Text,Image,Button,ForEach,LazyVGrid,GridItem,Spacer,LinearGradient,Rectangle,RoundedRectangle,Capsule,Circle,Array,StrokeStyle,List,Section,App,Scene,WindowGroup,ProgressView,Divider'.split(','));
  const FN = new Set('font,bold,frame,padding,background,foregroundStyle,clipShape,overlay,stroke,opacity,fill,tint,tag,tabItem,navigationTitle,navigationBarTitleDisplayMode,preferredColorScheme,caption,caption2,title,title2,title3,headline,subheadline,system,large,inline,dark,secondary,tertiary,white,horizontal,vertical,bottom,leading,trailing,topLeading,bottomTrailing,flexible,lineLimit,trim,rotationEffect,degrees,yellow,red,init,samples,playlist,today,popular,categories,stats,largeTitle,footnote,multicolor,symbolRenderingMode,listStyle,plain,searchable,listRowBackground,clear,shadow,strokeBorder,map,trimmingCharacters,split,count,tint,scrollIndicators'.split(','));

  let o = '', i = 0;
  const n = code.length;
  const E = c => c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c;

  while (i < n) {
    // @keyword
    if (code[i] === '@' && i + 1 < n && /[a-zA-Z]/.test(code[i + 1])) {
      let w = '@'; i++;
      while (i < n && /[a-zA-Z0-9_]/.test(code[i])) w += code[i++];
      o += `<span class="t-kw">${w}</span>`;
      continue;
    }
    // Comments
    if (code[i] === '/' && code[i + 1] === '/') {
      let cm = '';
      while (i < n && code[i] !== '\n') cm += E(code[i++]);
      o += `<span class="t-cm">${cm}</span>`;
      continue;
    }
    // Strings
    if (code[i] === '"') {
      let s = E(code[i++]);
      while (i < n && code[i] !== '"') {
        if (code[i] === '\\' && i + 1 < n) { s += E(code[i++]); s += E(code[i++]); continue; }
        s += E(code[i++]);
      }
      if (i < n) s += E(code[i++]);
      o += `<span class="t-str">${s}</span>`;
      continue;
    }
    // Dot-access
    if (code[i] === '.' && i + 1 < n && /[a-zA-Z_]/.test(code[i + 1])) {
      let w = '.'; i++;
      while (i < n && /[a-zA-Z0-9_]/.test(code[i])) w += code[i++];
      const nm = w.slice(1);
      o += FN.has(nm)
        ? `<span class="t-dot">.</span><span class="t-fn">${nm}</span>`
        : `<span class="t-dot">.</span>${nm}`;
      continue;
    }
    // Words
    if (/[a-zA-Z_]/.test(code[i])) {
      let w = '';
      while (i < n && /[a-zA-Z0-9_]/.test(code[i])) w += code[i++];
      o += KW.has(w) ? `<span class="t-kw">${w}</span>` : TP.has(w) ? `<span class="t-tp">${w}</span>` : w;
      continue;
    }
    // Numbers
    if (/[0-9]/.test(code[i])) {
      let num = '';
      while (i < n && /[0-9.]/.test(code[i])) num += code[i++];
      o += `<span class="t-num">${num}</span>`;
      continue;
    }
    o += E(code[i++]);
  }
  return o;
};
