import json
base_css="#hook{top:200px;font-size:100px}.lab{top:470px;font-size:58px}#div{top:470px;height:800px}.kc{top:1085px;font-size:116px}#cap{top:1285px;left:64px;right:140px;font-size:70px}svg>rect{fill:#0a0a0a}.lab small{font-size:24px;letter-spacing:.1em}body::after{content:'%s';position:absolute;left:0;right:80px;top:1450px;text-align:center;font-family:I;font-weight:600;font-size:19px;letter-spacing:.02em;color:#777;z-index:3;padding:0 40px}"
def it(t,k,x,y,s,kc): return dict(t=t,kind=k,x=x,y=y,s=s,kcal=kc)
def ln(side,at,text): return dict(side=side,at=at,text=text)
o=lambda s:f"<span class='o'>{s}</span>"; g=lambda s:f"<span class='g'>{s}</span>"; r=lambda s:f"<span class='r'>{s}</span>"
avo=dict(series="HIDDEN CALORIES",ep="09",hook="Avocado toast<br>"+o("on a cut?"),
 css=base_css%"USDA /100 g: sourdough (French bread) 272 kcal · avocado 160 · olive oil 884 · feta 264 · poached egg 143 · cherry tomatoes 18",
 panel=[440,840],endAt=31.6,end=32.85,endLine="Comment your go-to breakfast 👇",
 L=dict(label="Plate 1<small>THE BRUNCH CLASSIC</small>",col="#FF6A1A",items=[it(5.34,"bread",200,760,1.0,272),it(7.08,"avocado",400,720,0.9,224),it(8.34,"oil",420,940,0.8,124),it(9.69,"feta",190,960,0.8,79)]),
 R=dict(label="Plate 2<small>SAME TOAST</small>",col="#2BD46B",items=[it(14.03,"bread",200,760,0.75,136),it(14.89,"avocado",400,720,0.6,112),it(17.46,"egg",140,940,0.6,72),it(17.56,"egg",250,960,0.6,72),it(17.66,"egg",360,940,0.6,71),it(18.67,"cherrytom",420,830,0.7,14)]),
 lines=[ln("both",0,""),ln("both",1.62,"Keep it.<br>Build it "+o("smarter")),ln("L",3.27,"Plate 1"),ln("L",4.02,"The "+o("brunch classic")),
 ln("L",5.34,"Sourdough, 2 slices<br>"+o("100 g")),ln("L",7.08,"A whole avocado<br>"+o("140 g")),ln("L",8.34,"Olive oil drizzle<br>"+o("1 tbsp · 14 g")),ln("L",9.69,"Feta<br>"+o("30 g")),ln("L",10.51,o("699 kcal")),
 ln("R",12.25,"Plate 2"),ln("R",13.09,"Same "+g("toast")),ln("R",14.03,"1 slice<br>"+g("50 g")),ln("R",14.89,"Half the avocado<br>"+g("70 g")),ln("R",16.04,g("No")+" oil"),ln("R",16.84,g("No")+" feta"),
 ln("R",17.46,"3 poached eggs<br>"+g("150 g")),ln("R",18.67,"Cherry tomatoes<br>"+g("80 g")),ln("R",19.61,g("477 kcal")),
 ln("both",21.62,g("222")+" kcal<br>less"),ln("both",23.15,"Protein<br>~18 g → "+g("~26 g")),ln("both",24.6,"Oil + extra avocado<br>= "+o("236 kcal")),
 ln("both",28.12,"What's your<br>"+o("go-to breakfast?")),ln("both",29.49,"Comment it.<br>I'll build the "+o("smarter")+" one")])
assert sum(i['kcal'] for i in avo['L']['items'])==699 and sum(i['kcal'] for i in avo['R']['items'])==477
grid=[(x,y) for y in (700,790,880,970) for x in (100,200,300,400)]
ny=dict(series="FAT LOSS TRAPS",ep="17",hook="Lose "+o("5 kg")+"<br>before New Year?",
 css=base_css%"1 kg body fat ≈ 7,700 kcal (common rule of thumb; real loss is not perfectly linear) · Dec 16 → Jan 1 = 16 days · 38,500 ÷ 16 ≈ 2,400 kcal a day",
 panel=[440,840],endAt=30.1,end=31.35,endLine="Comment what you eat at Christmas 👇",
 L=dict(label="5 kg of fat<small>BY NEW YEAR</small>",col="#FF4A4A",items=[it(4.2+0.15*i,"butter",x,y,1.5,7700) for i,(x,y) in enumerate([(130,740),(270,740),(410,740),(200,910),(340,910)])]),
 R=dict(label="The real plan<small>−500 KCAL A DAY</small>",col="#2BD46B",items=[it(round(19.12+0.08*i,2),"plate",x,y,0.17,500) for i,(x,y) in enumerate(grid)]),
 lines=[ln("both",0,""),ln("both",1.94,"Let's do<br>the "+o("math")),ln("L",3.04,"5 kg of "+r("fat")),ln("L",4.7,"1 kg ≈ 7,700 kcal<br>→ "+r("38,500 kcal")),
 ln("L",7.01,r("16 days")+" left"),ln("L",9.12,"= "+r("−2,400 kcal")+"<br>every day"),ln("L",12.79,"More than most<br>people "+r("eat")+" in a day"),
 ln("both",14.69,"Now the<br>"+g("real plan")),ln("R",16.07,g("−500 kcal")+"<br>a day"),ln("R",17.72,"for "+g("16 days")),ln("R",19.12,"16 × 500<br>= "+g("8,000 kcal")),
 ln("R",20.57,"≈ "+g("1 kg")+" of fat"),ln("both",22.0,g("1 real kilo")),ln("both",23.16,"And you still<br>get "+g("Christmas")),
 ln("both",24.6,"Scale shows more?"),ln("both",25.63,"Mostly "+g("water")),
 ln("both",26.86,"What do you eat<br>most at "+o("Christmas?")),ln("both",28.39,"Comment it.<br>I'll do the "+o("math"))])
json.dump(avo,open('avo/food.json','w'),indent=1,ensure_ascii=False); json.dump(ny,open('ny/food.json','w'),indent=1,ensure_ascii=False)
