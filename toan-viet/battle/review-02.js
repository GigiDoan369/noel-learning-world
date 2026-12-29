/* Mathcraft · school review 02 (2026-12-09). Original parallel questions, no source PDF or personal data. */
(function(){'use strict';const bank=(function createReview02(){
  const input=(prompt,answer,hint,why)=>({kind:"input",prompt,answer:String(answer),hint,why});
  const choice=(prompt,answer,wrong,hint,why)=>({kind:"choice",prompt,answer,tiles:[answer,...wrong],hint,why});
  const tf=(prompt,truth,hint,why)=>choice("Đúng hay sai? "+prompt,truth?"Đúng":"Sai",[truth?"Sai":"Đúng"],hint,why);
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const lcm=(a,b)=>a*b/gcd(a,b);
  const pools={
    "Số tự nhiên":[
      ()=>input("Kho có 8 kiện sổ giá 9 000 đồng/kiện, 5 bút giá 4 000 đồng/cây và 3 tẩy giá 2 000 đồng/cục. Tổng tiền (đồng)?",8*9000+5*4000+3*2000,"Nhân số lượng với đơn giá từng loại, rồi cộng.","72 000 + 20 000 + 6 000 = 98 000 đồng."),
      ()=>input("Đã mua vật tư hết 96 000 đồng. Mua thêm 4 thước giống nhau thì tổng tiền là 120 000 đồng. Giá mỗi thước (đồng)?",(120000-96000)/4,"Lấy tổng tiền trừ tiền cũ, rồi chia 4.","(120 000 − 96 000) : 4 = 6 000 đồng."),
      ()=>choice("Chọn công thức đúng để tính số mũ của 5²⁶ : 5⁸.","5¹⁸",["5³⁴","5³","5²⁶"],"Chia hai lũy thừa cùng cơ số: trừ số mũ.","5²⁶ : 5⁸ = 5¹⁸."),
      ()=>input("Tính 3⁴ + 2⁵ − 11.",3**4+2**5-11,"Tính các lũy thừa trước.","81 + 32 − 11 = 102."),
      ()=>tf("4⁰ + 2³ = 9.",true,"Số khác 0 mũ 0 bằng 1.","1 + 8 = 9."),
      ()=>input("Một đội có 6 hộp, mỗi hộp 12 túi, mỗi túi 5 đinh. Tổng số đinh?",6*12*5,"Nhân cả ba số.","6 × 12 × 5 = 360.")
    ],
    "Thứ tự phép tính":[
      ()=>input("Tính 5² × [48 − (3² + 7)] : 4.",25*(48-(9+7))/4,"Tính lũy thừa và ngoặc trong trước; nhân chia từ trái sang phải.","25 × 32 : 4 = 200."),
      ()=>input("Tính 2³ × 5² + 7⁹ : 7⁹ − 2025⁰.",8*25+1-1,"Chia hai lũy thừa bằng nhau được 1; số khác 0 mũ 0 bằng 1.","200 + 1 − 1 = 200."),
      ()=>input("Tính nhanh 36 × (−73) + 36 × (−27) + 600.",36*(-73-27)+600,"Đặt thừa số chung 36.","36 × (−100) + 600 = −3000."),
      ()=>input("Tính nhanh (−15) × 38 + (−15) × 61 − 15.",-15*(38+61+1),"Viết −15 thành (−15) × 1.","(−15) × 100 = −1500."),
      ()=>input("Tính 214 − (615 − 385) − 14 + 900.",214-(615-385)-14+900,"Đổi dấu các số hạng trong ngoặc nếu bỏ dấu ngoặc.","214 − 615 + 385 − 14 + 900 = 870."),
      ()=>choice("Bỏ dấu ngoặc: 2030 − (−8 + 12 − 20).","2030 + 8 − 12 + 20",["2030 − 8 + 12 − 20","2030 + 8 + 12 − 20","2030 − 8 − 12 + 20"],"Dấu trừ đứng trước ngoặc: đổi dấu tất cả số hạng.","−(−8 + 12 − 20) = 8 − 12 + 20.")
    ],
    "Chia hết":[
      ()=>choice("Số nào chia hết cho 2, 3, 5 nhưng không chia hết cho 9?","420",["450","425","412"],"Chữ số cuối là 0; tổng chữ số chia hết cho 3 nhưng không chia hết cho 9.","420 tận cùng 0, tổng chữ số 6."),
      ()=>choice("Tập hợp các ước nguyên của 19 là gì?","{−19; −1; 1; 19}",["{1; 19}","{−19; 19}","{0; 1; 19}"],"19 là số nguyên tố; xét cả ước âm và dương.","Các ước nguyên là ±1 và ±19."),
      ()=>choice("Liệt kê các bội nguyên của 5 thỏa mãn −16 < x < 7.","{−15; −10; −5; 0; 5}",["{−10; −5; 0; 5}","{0; 5}","{−15; −10; −5; 5}"],"Bội nguyên có thể âm, dương hoặc bằng 0.","Các bội của 5 trong khoảng là −15, −10, −5, 0, 5."),
      ()=>choice("Liệt kê các ước nguyên của 36 thỏa mãn −5 < x < 13.","{−4; −3; −2; −1; 1; 2; 3; 4; 6; 9; 12}",["{1; 2; 3; 4; 6; 9; 12}","{−4; −3; −2; −1; 0; 1; 2; 3; 4; 6; 9; 12}","{−4; −3; −2; −1; 1; 2; 3; 4; 6; 9}"],"Liệt kê ước âm/dương; 0 không phải ước; kiểm tra hai cận.","Ước dương 36 gồm 1, 2, 3, 4, 6, 9, 12, 18, 36; lọc cả ước âm theo khoảng."),
      ()=>input("Chữ số x nhỏ nhất để số 54x chia hết cho 2, 3 và 5?",0,"Chia hết cho 2 và 5 thì chữ số cuối là 0.","540 có tổng chữ số 9 nên chia hết cho 3."),
      ()=>tf("Số 630 chia hết cho 2, 3, 5 nhưng không chia hết cho 9.",false,"Kiểm tra tổng chữ số.","6 + 3 + 0 = 9, nên 630 chia hết cho 9.")
    ],
    "ƯCLN và BCNN":[
      ()=>choice("Ước chung dương của 36, 54, 90 nhỏ hơn 10 là?","{1; 2; 3; 6; 9}",["{1; 3; 9}","{1; 2; 3; 6}","{1; 2; 3; 6; 9; 18}"],"Tìm ƯCLN trước rồi liệt kê các ước dương nhỏ hơn 10.","ƯCLN = 18. Các ước nhỏ hơn 10 là 1, 2, 3, 6, 9."),
      ()=>input("Cho a = 2³ × 3 × 5 và b = 2 × 3². Tìm BCNN(a,b).",2**3*3**2*5,"Lấy mỗi thừa số nguyên tố với số mũ lớn nhất.","BCNN = 2³ × 3² × 5 = 360."),
      ()=>input("Cho a = 3⁴ × 5 và b = 2 × 3² × 7. Tìm ƯCLN(a,b).",3**2,"Lấy thừa số nguyên tố chung với số mũ nhỏ nhất.","ƯCLN = 3² = 9."),
      ()=>input("Có 60 khiên, 42 mũ, 78 kiếm. Chia đều cả ba loại thành nhiều đội nhất, không dư. Số đội?",gcd(gcd(60,42),78),"Tìm ƯCLN của cả ba số.","ƯCLN(60,42,78) = 6."),
      ()=>input("60 khiên, 42 mũ, 78 kiếm được chia đều thành nhiều đội nhất. Tổng số vật phẩm mỗi đội?",(60+42+78)/gcd(gcd(60,42),78),"Tìm số đội bằng ƯCLN, rồi chia tổng vật phẩm.","Có 6 đội; 180 : 6 = 30 vật phẩm."),
      ()=>input("Hai đoàn tiếp tế xuất phát cùng ngày, lặp lại mỗi 6 và 8 ngày. Sau ít nhất bao nhiêu ngày họ lại gặp nhau?",lcm(6,8),"Tìm BCNN(6,8).","BCNN(6,8) = 24 ngày."),
      ()=>tf("Hai đoàn đi mỗi 6 và 8 ngày, hôm nay gặp nhau. Trong 70 ngày tiếp theo họ gặp thêm 3 lần.",false,"Các lần gặp lại là bội dương của BCNN(6,8).","Gặp lại ngày 24 và 48; ngày 72 nằm ngoài 70 ngày."),
      ()=>tf("Chia đều 54, 72 và 90 vật phẩm thành 18 đội là cách chia được nhiều đội nhất.",true,"So sánh 18 với ƯCLN của ba số.","ƯCLN(54,72,90) = 18.")
    ],
    "Hình học":[
      ()=>choice("Hình nào luôn có bốn cạnh bằng nhau?","Hình thoi",["Hình chữ nhật","Hình thang cân","Hình bình hành bất kỳ"],"Xét đặc điểm đúng với mọi hình của mỗi loại.","Hình thoi có bốn cạnh bằng nhau."),
      ()=>choice("Ba độ dài cạnh nào tạo thành tam giác đều?","7 cm; 7 cm; 7 cm",["7 cm; 7 cm; 9 cm","5 cm; 6 cm; 7 cm","6 cm; 8 cm; 10 cm"],"Tam giác đều có ba cạnh bằng nhau.","Ba cạnh 7 cm bằng nhau."),
      ()=>input("Một mảnh đất hình thoi có cạnh 28 m. Chu vi (m)?",4*28,"Nhân độ dài cạnh với 4.","4 × 28 = 112 m."),
      ()=>input("Nền nhà dài 14 m, rộng 6 m. Dùng gạch vuông cạnh 0,5 m lát kín, không hao hụt. Cần bao nhiêu viên?",14*6/(.5*.5),"Tính diện tích nền và diện tích một viên gạch.","84 : 0,25 = 336 viên."),
      ()=>input("Vườn chữ nhật 16 m × 12 m. Làm lối đi rộng 2 m ở phía ngoài bao quanh cả bốn cạnh. Diện tích lối đi (m²)?",(16+4)*(12+4)-16*12,"Mỗi chiều ngoài tăng 4 m; lấy diện tích ngoài trừ vườn.","20 × 16 − 16 × 12 = 128 m²."),
      ()=>input("Lối đi rộng 2 m nằm ngoài vườn 16 m × 12 m. Gạch 0,5 m²/viên, giá 20 000 đồng/viên. Tổng chi phí lát kín (đồng)?",((16+4)*(12+4)-16*12)/.5*20000,"Tính diện tích lối đi, chia diện tích viên gạch rồi nhân giá.","128 : 0,5 × 20 000 = 5 120 000 đồng."),
      ()=>tf("Vườn 16 m × 12 m có lối đi ngoài rộng 2 m bao quanh. Nếu gạch 0,5 m²/viên thì cần 240 viên để lát kín.",false,"Tính diện tích lối đi ngoài trước.","Lối đi 128 m², cần 128 : 0,5 = 256 viên."),
      ()=>input("Đất chữ nhật dài 32 m, rộng 18 m. Lối đi hình bình hành có đáy 5 m, chiều cao 18 m. Diện tích đất còn lại (m²)?",32*18-5*18,"Diện tích chữ nhật trừ đáy nhân chiều cao của hình bình hành.","576 − 90 = 486 m²."),
      ()=>input("Sân chữ nhật 10 m × 8 m bị cắt bỏ một góc chữ nhật 3 m × 2 m (hai cạnh phần cắt nằm trên biên sân). Diện tích còn lại (m²)?",80-6,"Lấy diện tích ban đầu trừ phần cắt.","80 − 6 = 74 m²."),
      ()=>input("Sân chữ nhật 10 m × 8 m bị cắt bỏ góc 3 m × 2 m như hình chữ L. Rào kín toàn bộ biên mới, giá 100 000 đồng/m. Tổng tiền (đồng)?",2*(10+8)*100000,"Phần biên mất đi bằng phần biên mới ở góc lõm.","Chu vi vẫn 36 m; 36 × 100 000 = 3 600 000 đồng.")
    ],
    "Tìm x":[
      ()=>input("Tìm số nguyên x: 7(x + 36) = −168.",-168/7-36,"Chia hai vế cho 7, rồi trừ 36.","x + 36 = −24; x = −60."),
      ()=>input("Tìm x: 148 − (x + 12) = −20.",148+20-12,"Chuyển vế để tìm x + 12.","x + 12 = 168; x = 156."),
      ()=>input("Tìm x: (−4)(x + 28) = −112.",-112/-4-28,"Chia hai vế cho −4, rồi trừ 28.","x + 28 = 28; x = 0."),
      ()=>input("Tìm x: (x − 6) × 5 + 10 = −70.",(-70-10)/5+6,"Trừ 10, chia 5, cộng 6.","5(x − 6) = −80; x − 6 = −16; x = −10."),
      ()=>input("Tìm x: −126 − (x − 15) = −3³ × 4.",-126+15+27*4,"Tính −3³ × 4, sau đó bỏ ngoặc vế trái.","−111 − x = −108; x = −3."),
      ()=>input("Tìm x: 18(x − 9) − 24 = 48.",(48+24)/18+9,"Cộng 24, chia 18, cộng 9.","18(x − 9) = 72; x = 13."),
      ()=>input("Tìm số nguyên dương x: (x − 2)² + 11 = 47.",8,"(x − 2)² = 36. Xét cả hai dấu và chọn x dương.","x − 2 = 6 hoặc −6; x = 8 hoặc −4; chỉ 8 dương."),
      ()=>input("Tìm x: (x + 24) : 3 − 2⁴ = −9.",(-9+16)*3-24,"Tính 2⁴, cộng 16, nhân 3 rồi trừ 24.","(x + 24) : 3 = 7; x = −3.")
    ],
    "Số nguyên":[
      ()=>choice("Liệt kê các số nguyên x thỏa mãn −5 < x ≤ 2.","{−4; −3; −2; −1; 0; 1; 2}",["{−5; −4; −3; −2; −1; 0; 1; 2}","{−4; −3; −2; −1; 0; 1}","{0; 1; 2}"],"Dấu < không lấy cận, dấu ≤ lấy cận.","Không lấy −5, có lấy 2."),
      ()=>choice("Liệt kê x ∈ ℤ thỏa mãn −4 ≤ x < 3.","{−4; −3; −2; −1; 0; 1; 2}",["{−3; −2; −1; 0; 1; 2}","{−4; −3; −2; −1; 0; 1; 2; 3}","{−4; −3; −2; −1; 1; 2}"],"Lấy −4, không lấy 3, nhớ số 0.","Các số nguyên từ −4 đến 2."),
      ()=>choice("Khẳng định nào đúng?","−12 ∈ ℤ",["−12 ∈ ℕ","−7 ∉ ℤ","−5 ∈ ℕ"],"Số nguyên gồm số âm, số 0 và số dương.","−12 là số nguyên, không phải số tự nhiên."),
      ()=>input("Trên trục số, điểm A cách 0 đúng 8 đơn vị về bên trái. Số đối của số tại A là?",8,"A biểu diễn −8. Số đối nằm phía bên kia 0.","Số đối của −8 là 8."),
      ()=>({kind:"drag",prompt:"Sắp xếp các số nguyên theo thứ tự tăng dần.",tiles:["0","−3","8","−11"],solution:[3,1,0,2],hint:"Số âm càng xa 0 càng nhỏ.",why:"−11 < −3 < 0 < 8."}),
      ()=>tf("(−6) × (−9) < 0.",false,"Tích hai số âm là số dương.","(−6) × (−9) = 54 > 0."),
      ()=>input("Tính 24 + (−39).",24-39,"Lấy hiệu hai giá trị tuyệt đối, theo dấu số có giá trị tuyệt đối lớn hơn.","24 − 39 = −15."),
      ()=>input("Tính (−7) × 12 + (−8) × (−5).",-7*12+40,"Nhân trước rồi cộng; âm nhân âm ra dương.","−84 + 40 = −44.")
    ]
  };
  const decks={},last={};
  function shuffled(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  function next(topic,difficulty){
    const p=pools[topic];if(!p)return null;
    const key=topic+":"+difficulty;
    if(!decks[key]?.length){decks[key]=shuffled(p.map((_,i)=>i));if(decks[key].at(-1)===last[key]&&decks[key].length>1){[decks[key][0],decks[key][decks[key].length-1]]=[decks[key].at(-1),decks[key][0]]}}
    const idx=decks[key].pop();last[key]=idx;const q=p[idx]();
    if(q.kind==="choice")q.tiles=shuffled(q.tiles);
    q.source="Đề 02 · 09/12/2026 · Bài tương tự";
    return q;
  }
  return {next,pools};
})();window.MathcraftReview02={next:bank.next,catalog:()=>Object.entries(bank.pools).flatMap(([topic,pool],topicIndex)=>pool.map((make,index)=>({topic,legacyId:(topicIndex+1)+'-'+(index+1),question:make()})))};})();
