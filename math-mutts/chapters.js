// Stable IDs: never reuse or renumber a released question ID.
window.CHAPTERS=[{
 id:'c01',title:'Tập 1 · Thành phố náo loạn',subtitle:'Đặt ẩn, chia hết, cực hạn và kiểm tra điều kiện',quests:[
 {id:'tournament',icon:'⚽',title:'Vụ 01 · Sân bóng mất điểm',method:'Cực hạn · Đếm hai cách',intro:'Một máy tính điểm bị lỗi! Bốn đội A, B, C, D thi đấu vòng tròn một lượt. Thắng 3 điểm, hòa 1 điểm mỗi đội, thua 0 điểm. A có 6 điểm, B có 5 điểm, C có 1 điểm. Tìm điểm của D và giải thích vì sao.',questions:[
 {id:'t1',q:'Cả giải có bao nhiêu trận?',type:'number',answer:6,hint:'Mỗi đội gặp 3 đội khác. Mỗi trận được đếm hai lần.',why:'4 × 3 ÷ 2 = 6 trận.'},
 {id:'t2',q:'A có 6 điểm sau 3 trận. Thành tích nào bắt buộc đúng?',type:'choice',options:['1 thắng, 2 hòa','2 thắng, 1 thua','3 hòa','2 thắng, 1 hòa'],answer:1,hint:'Nếu chỉ thắng 1 trận, điểm tối đa là bao nhiêu?',why:'Một trận thắng và hai trận hòa chỉ được 5 điểm. Hai thắng, một thua mới được 6.'},
 {id:'t3',q:'B có 5 điểm. Hai trận hòa của B phải gặp đội nào?',type:'choice',options:['A và C','A và D','C và D'],answer:2,hint:'A không có trận hòa. B phải thắng 1, hòa 2.',why:'B hòa C và D. C chỉ có 1 điểm nên không có trận hòa khác. A cũng không hòa. Cả giải đúng 2 trận hòa.'},
 {id:'t4',q:'Có 2 trận hòa và 4 trận thắng–thua. Tổng điểm cả giải là bao nhiêu?',type:'number',answer:16,hint:'Một trận hòa tạo tổng cộng 2 điểm; một trận thắng–thua tạo 3 điểm.',why:'2 × 2 + 4 × 3 = 16.'},
 {id:'t5',q:'Đội D được bao nhiêu điểm?',type:'number',answer:4,hint:'Trừ tổng điểm ba đội đã biết.',why:'16 − (6 + 5 + 1) = 4.'}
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
