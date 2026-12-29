// Stable IDs: never reuse or renumber a released question ID.
window.CHAPTERS=[{
 id:'c01',title:'Tập 1 · Thành phố náo loạn',subtitle:'Đặt ẩn, chia hết, cực hạn và kiểm tra điều kiện',quests:[
 {id:'tournament',icon:'⚽',title:'Vụ 01 · Sân bóng mất điểm',method:'Cực hạn · Đếm hai cách',intro:'Một máy tính điểm bị lỗi! Bốn đội A, B, C, D thi đấu vòng tròn một lượt. Thắng: đội thắng nhận 3 điểm, đội thua 0 điểm. Hòa: mỗi đội nhận 1 điểm (cả hai đội nhận tổng cộng 2 điểm). A có 6 điểm, B có 5 điểm, C có 1 điểm. Tìm điểm của D và giải thích vì sao.',questions:[
 {id:'t1',q:'Cả giải có bao nhiêu trận?',type:'number',answer:6,hint:'Mỗi đội gặp 3 đội khác. Mỗi trận được đếm hai lần.',why:'4 × 3 ÷ 2 = 6 trận.'},
 {id:'t2',q:'A có 6 điểm sau 3 trận. Thành tích nào bắt buộc đúng?',type:'choice',options:['1 thắng, 2 hòa','2 thắng, 1 thua','3 hòa','2 thắng, 1 hòa'],answer:1,hint:'Nếu chỉ thắng 1 trận, điểm tối đa là bao nhiêu?',why:'Một trận thắng và hai trận hòa chỉ được 5 điểm. Hai thắng, một thua mới được 6.'},
 {id:'t3',q:'B có 5 điểm. Hai trận hòa của B phải gặp đội nào?',type:'choice',options:['A và C','A và D','C và D'],answer:2,hint:'A không có trận hòa. B phải thắng 1, hòa 2.',why:'B hòa C và D. C chỉ có 1 điểm nên không có trận hòa khác. A cũng không hòa. Cả giải đúng 2 trận hòa.'},
 {id:'t4',q:'Có 2 trận hòa và 4 trận thắng–thua. Cộng điểm của cả 4 đội, tổng cộng bao nhiêu?',type:'number',answer:16,hint:'Mỗi trận hòa: 1 + 1 = 2 điểm cho hai đội. Mỗi trận thắng–thua: 3 + 0 = 3 điểm.',why:'Hai trận hòa: 2 × (1 + 1) = 4 điểm. Bốn trận thắng–thua: 4 × (3 + 0) = 12 điểm. Tổng điểm của cả 4 đội: 4 + 12 = 16. Nếu chỉ tính 1 điểm mỗi trận hòa thì đã bỏ sót điểm của đội còn lại.'},
 {id:'t5',q:'Đội D được bao nhiêu điểm?',type:'number',answer:4,hint:'Trừ tổng điểm ba đội đã biết.',why:'A + B + C = 6 + 5 + 1 = 12 điểm. Tổng điểm cả 4 đội là 16, nên D = 16 − 12 = 4 điểm. Kiểm tra: D thắng C (3 điểm), hòa B (1 điểm), thua A (0 điểm).'}
 ]},
 {id:'divisibility',icon:'🔧',title:'Vụ 02 · Máy khóa số bị lỗi',method:'Chia hết · Đặt ẩn · Ước lượng',intro:'Cửa phòng thí nghiệm chỉ mở khi tìm đúng mã. Tìm các số tự nhiên x, y > 1 sao cho x + 1 chia hết cho y và y + 1 chia hết cho x. Hai điều kiện đối xứng; trong đường giải này, xét x ≥ y trước.',questions:[
 {id:'d1',q:'Nếu x = y thì điều kiện x + 1 chia hết cho y trở thành gì?',type:'choice',options:['x chia hết cho 1','x chia hết cho x + 1','x + 1 chia hết cho x'],answer:2,hint:'Thay y bằng x.',why:'x + 1 chia hết cho x thì 1 chia hết cho x, vô lý vì x > 1.'},
 {id:'d2',q:'Vậy x > y. Vì là số tự nhiên, ta có y + 1 ≤ x. Biết y + 1 là bội dương của x. Kết luận?',type:'choice',options:['y + 1 = x','y + 1 = 2x','y = x'],answer:0,hint:'Bội dương nhỏ nhất của x là x.',why:'Một bội dương của x không lớn hơn x chỉ có thể bằng x.'},
 {id:'d3',q:'Thay x = y + 1 vào điều kiện x + 1 chia hết cho y. Số nào bắt buộc chia hết cho y?',type:'number',answer:2,hint:'x + 1 = y + 2. Trừ y.',why:'y + 2 chia hết cho y và y chia hết cho y, nên 2 chia hết cho y.'},
 {id:'d4',q:'Vì y > 1 và 2 chia hết cho y, y bằng bao nhiêu?',type:'number',answer:2,hint:'Liệt kê các ước dương của 2.',why:'Ước dương duy nhất của 2 lớn hơn 1 là 2. Khi đó x = 3.'},
 {id:'d5',q:'Xét thêm trường hợp x < y bằng tính đối xứng. Tập nghiệm đầy đủ là gì?',type:'choice',options:['Chỉ (3, 2)','(3, 2) và (2, 3)','(2, 2) và (3, 3)'],answer:1,hint:'Đổi vai trò của x và y, rồi kiểm tra lại cả hai điều kiện.',why:'(3, 2): 4 chia hết cho 2, 3 chia hết cho 3. Đổi x và y cũng thỏa mãn.'}
 ]},
 {id:'money',icon:'🍪',title:'Vụ 03 · Két tiền bánh thưởng',method:'Đặt ẩn · Suy luận chia hết · Tối ưu',intro:'Siêu chó cần mua bánh thưởng cho cả đội. Có tối đa 50 tờ mỗi mệnh giá 1.000, 5.000 và 10.000 đồng. Chọn đúng 100.000 đồng, phải có cả ba mệnh giá. Hãy làm số tờ 1.000 đồng ít nhất có thể. Gọi số tờ lần lượt là x, y, z.',questions:[
 {id:'m1',q:'Chia phương trình tổng tiền cho 1.000. Chọn đẳng thức đúng.',type:'choice',options:['x + y + z = 100','x + 5y + 10z = 100','x + 5y + 10z = 1000'],answer:1,hint:'Mỗi mệnh giá được chia cho 1.000.',why:'1000x + 5000y + 10000z = 100000, nên x + 5y + 10z = 100.'},
 {id:'m2',q:'Vì 5y, 10z và 100 đều chia hết cho 5, x phải thỏa điều kiện nào?',type:'choice',options:['x chia hết cho 10','x chia hết cho 5','x là số lẻ'],answer:1,hint:'x = 100 − 5y − 10z.',why:'Hiệu các bội của 5 vẫn là bội của 5.'},
 {id:'m3',q:'Phải có ít nhất một tờ 1.000 đồng. Số tờ 1.000 đồng nhỏ nhất có thể là bao nhiêu?',type:'number',answer:5,hint:'Tìm bội dương nhỏ nhất của 5.',why:'x > 0 và x chia hết cho 5 nên x ≥ 5. Cần tìm cách chọn đạt được x = 5.'},
 {id:'m4',q:'Hãy lắp một bộ tiền đúng 100.000 đồng với x = 5 và có cả ba mệnh giá.',type:'allocation',hint:'Sau khi lấy 5 tờ 1.000 đồng, còn 95.000 đồng. Có thể thử 9 tờ 10.000 đồng.',why:'Ví dụ x = 5, y = 1, z = 9. Mọi bộ số nguyên dương x = 5, y + 2z = 19 đều thỏa yêu cầu.'},
 {id:'m5',q:'Vì sao cách chọn vừa tìm được chứng minh được x = 5 là tối ưu?',type:'choice',options:['Vì chỉ có duy nhất một cách đổi tiền','Vì x ≥ 5 và đã tìm được một cách đạt x = 5','Vì tổng số tờ tiền bằng 5'],answer:1,hint:'Phân biệt cận dưới với việc có nghiệm đạt cận đó.',why:'Không thể có x nhỏ hơn 5; có ít nhất một bộ hợp lệ đạt 5. Vậy giá trị nhỏ nhất là 5.'}
 ]}
 ]}];

// Parallel transfer practice; never part of episode scoring or rewards.
window.MM_REPAIR={
  "t1": {
    "id": "repair-t1",
    "type": "number",
    "q": "Có 5 đội thi đấu vòng tròn một lượt. Mỗi cặp đội gặp nhau đúng một lần. Có tất cả bao nhiêu trận?",
    "answer": 10,
    "hint": "Đếm mỗi đội gặp 4 đội, sau đó chia 2.",
    "why": "5 × 4 ÷ 2 = 10 trận."
  },
  "t2": {
    "id": "repair-t2",
    "type": "choice",
    "q": "Một đội chơi 4 trận, được 9 điểm. Thắng 3 điểm, hòa 1 điểm, thua 0 điểm. Thành tích nào bắt buộc đúng?",
    "answer": 1,
    "options": [
      "2 thắng, 2 hòa",
      "3 thắng, 1 thua",
      "2 thắng, 1 hòa, 1 thua",
      "1 thắng, 3 hòa"
    ],
    "hint": "Thử tính điểm từng phương án, kiểm tra đủ 4 trận.",
    "why": "3 trận thắng được 9 điểm; trận còn lại thua. Hai thắng và hai hòa chỉ được 8 điểm."
  },
  "t3": {
    "id": "repair-t3",
    "type": "choice",
    "q": "Bốn đội P, Q, R, S đấu vòng tròn một lượt. Q được 5 điểm (thắng 3, hòa 1, thua 0); P không hòa trận nào. Q đã hòa với hai đội nào?",
    "answer": 2,
    "options": [
      "P và R",
      "P và S",
      "R và S"
    ],
    "hint": "Q có 3 trận; 5 điểm chỉ có thể là 1 thắng và 2 hòa.",
    "why": "Q phải hòa hai trận; P không hòa, nên đó là R và S."
  },
  "t4": {
    "id": "repair-t4",
    "type": "number",
    "q": "Giải có 10 trận, trong đó 3 trận hòa. Mỗi trận hòa chia 1 điểm cho mỗi đội, trận thắng–thua trao 3 điểm cho đội thắng. Tổng điểm toàn giải?",
    "answer": 27,
    "hint": "Mỗi trận hòa tạo 2 điểm; có 7 trận thắng–thua.",
    "why": "3 × 2 + 7 × 3 = 27 điểm."
  },
  "t5": {
    "id": "repair-t5",
    "type": "number",
    "q": "Bốn đội có tổng 17 điểm. A có 7, B có 4, C có 3. D có bao nhiêu điểm?",
    "answer": 3,
    "hint": "Trừ tổng điểm của A, B, C khỏi 17.",
    "why": "17 − (7 + 4 + 3) = 3 điểm."
  },
  "d1": {
    "id": "repair-d1",
    "type": "choice",
    "q": "Giả sử x = y > 2 và x + 2 chia hết cho y. Suy ra điều kiện nào?",
    "answer": 0,
    "options": [
      "2 chia hết cho x",
      "x chia hết cho 2",
      "x + 2 = 2x"
    ],
    "hint": "Thay y bằng x rồi trừ đi một bội của x.",
    "why": "Nếu x + 2 chia hết cho x, đồng thời x chia hết cho x, thì hiệu (x + 2) − x = 2 cũng chia hết cho x. Điều này vô lý khi x > 2."
  },
  "d2": {
    "id": "repair-d2",
    "type": "number",
    "q": "Số n là bội dương của 7 và n ≤ 7. n bằng bao nhiêu?",
    "answer": 7,
    "hint": "Các bội dương của 7 bắt đầu từ 7.",
    "why": "n = 7 vì bội dương tiếp theo là 14 > 7."
  },
  "d3": {
    "id": "repair-d3",
    "type": "number",
    "q": "Biết x = y + 2 và x + 3 chia hết cho y. Thay x vào rồi trừ y, số nhỏ cố định nào phải chia hết cho y?",
    "answer": 5,
    "hint": "x + 3 = y + 2 + 3.",
    "why": "y + 5 chia hết cho y và y chia hết cho y, nên hiệu 5 cũng chia hết cho y."
  },
  "d4": {
    "id": "repair-d4",
    "type": "number",
    "q": "y là số tự nhiên lớn hơn 1 và 7 chia hết cho y. y bằng bao nhiêu?",
    "answer": 7,
    "hint": "7 là số nguyên tố.",
    "why": "Các ước dương của 7 là 1, 7. Loại 1 vì y > 1."
  },
  "d5": {
    "id": "repair-d5",
    "type": "choice",
    "q": "Hai điều kiện x + 2 chia hết cho y và y + 2 chia hết cho x là đối xứng. Từ nghiệm (4, 2), cặp nào thu được bằng cách đổi vai trò của x và y?",
    "answer": 1,
    "options": [
      "(4, 4)",
      "(2, 4)",
      "(2, 2)"
    ],
    "hint": "Đổi chỗ x và y trong cả hai điều kiện.",
    "why": "(2, 4) thỏa: 2 + 2 = 4 chia hết cho 4; 4 + 2 = 6 chia hết cho 2."
  },
  "m1": {
    "id": "repair-m1",
    "type": "choice",
    "q": "Có x tờ 2.000đ, y tờ 6.000đ và z tờ 10.000đ, tổng 60.000đ. Chia phương trình tổng tiền cho 2.000, được gì?",
    "answer": 1,
    "options": [
      "x + y + z = 30",
      "x + 3y + 5z = 30",
      "2x + 6y + 10z = 30"
    ],
    "hint": "Chia từng hệ số và vế phải cho 2.000.",
    "why": "2.000x + 6.000y + 10.000z = 60.000 ⇒ x + 3y + 5z = 30."
  },
  "m2": {
    "id": "repair-m2",
    "type": "choice",
    "q": "Biết x + 4y + 8z = 36 với x, y, z là số nguyên dương. x chắc chắn chia hết cho số nào trong các lựa chọn?",
    "answer": 2,
    "options": [
      "3",
      "8",
      "4"
    ],
    "hint": "Viết x = 36 − 4y − 8z.",
    "why": "Cả 36, 4y và 8z đều là bội của 4, nên x là bội của 4."
  },
  "m3": {
    "id": "repair-m3",
    "type": "number",
    "q": "x là số nguyên dương và là bội của 4. Giá trị nhỏ nhất có thể của x là bao nhiêu?",
    "answer": 4,
    "hint": "Liệt kê các bội dương: 4, 8, 12…",
    "why": "x ≥ 4. Muốn chứng minh tối ưu trong bài có thêm điều kiện, còn phải tìm nghiệm đạt x = 4."
  },
  "m4": {
    "id": "repair-m4",
    "type": "number",
    "q": "Cho x + 4y + 8z = 36. Biết x = 4, y = 2. Tìm z để hoàn thành bộ nghiệm nguyên dương.",
    "answer": 3,
    "hint": "Thay x và y rồi chuyển các số đã biết sang phải.",
    "why": "4 + 8 + 8z = 36 ⇒ 8z = 24 ⇒ z = 3."
  },
  "m5": {
    "id": "repair-m5",
    "type": "choice",
    "q": "Trong bài x + 4y + 8z = 36, x, y, z nguyên dương, em đã chứng minh x ≥ 4 và tìm được nghiệm (4, 2, 3). Điều nào chứng minh x = 4 là tối ưu?",
    "answer": 0,
    "options": [
      "Có cận dưới x ≥ 4 và một nghiệm đạt đúng cận",
      "Nghiệm (4, 2, 3) là nghiệm duy nhất",
      "Tổng ba ẩn là 9"
    ],
    "hint": "Cần hai phần: không thể nhỏ hơn và có thể đạt được.",
    "why": "Cận dưới loại mọi x < 4; nghiệm (4, 2, 3) đạt cận vì 4 + 8 + 24 = 36."
  }
};
