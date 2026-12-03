export type Landmark3DType =
  | 'hoi-an'
  | 'my-son'
  | 'cu-lao-cham'
  | 'bay-mau'
  | 'thanh-ha';

export interface DestinationItem {
  id: Landmark3DType;
  name: string;
  shortLabel: string;
  region: string;
  category: string;
  image?: string;
  illustrationKey?: 'thanh-ha';
  highlights: string[];
  mustTryDishId: string;
  mustTryDishName: string;
  summary: string;
  historyAndCulture: string[];
  architectureHighlight: string;
  travelTips: string[];
  bestTime: string;
  ticketNote: string;
  model3DTitle: string;
  model3DCaption: string;
}

export interface CulinaryItem {
  id: string;
  name: string;
  origin: string;
  priceRange: string;
  image?: string;
  illustrationKey?: 'com-ga' | 'banh-dap' | 'che-bap';
  shortDesc: string;
  flavorProfile: string;
  localSpots: {
    name: string;
    address: string;
    note: string;
  }[];
  simpleRecipe: string[];
  howToEnjoy: string;
  culinaryTip: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_quang_nam_hoian_1796281887465.jpg';

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'hoi-an',
    name: 'Phố cổ Hội An',
    shortLabel: 'Hội An',
    region: 'Thành phố Hội An',
    category: 'Di sản Văn hóa Thế giới',
    image: '/src/assets/images/hero_quang_nam_hoian_1796281887465.jpg',
    highlights: [
      'Chùa Cầu 400 năm tuổi bắc qua nhánh sông Hoài',
      'Khu phố đèn lồng tường vàng mái ngói âm dương',
      'Hội quán Phúc Kiến và nhà cổ Tấn Ký',
    ],
    mustTryDishId: 'cao-lau',
    mustTryDishName: 'Cao lầu Hội An',
    summary:
      'Thương cảng quốc tế sầm uất thế kỷ XVI–XVII, lưu giữ trọn vẹn kiến trúc giao thoa Việt – Hoa – Nhật cùng nhịp sống an yên bên dòng sông Hoài.',
    historyAndCulture: [
      'Từ thế kỷ XVI, Hội An (còn gọi là Faifo) là thương cảng lớn nhất Đàng Trong, đón thương nhân Nhật Bản, Trung Hoa, Bồ Đào Nha và Hà Lan đến giao thương tơ lụa, gốm sứ.',
      'Năm 1999, UNESCO công nhận Đô thị cổ Hội An là Di sản Văn hóa Thế giới nhờ bảo tồn nguyên vẹn cấu trúc đô thị cổ và đời sống văn hóa truyền thống.',
      'Vào đêm rằm (14 âm lịch hằng tháng), toàn bộ phố cổ tắt đèn điện, thắp sáng hàng nghìn chiếc đèn lồng lụa rực rỡ và thả hoa đăng trên sông Hoài.',
    ],
    architectureHighlight:
      'Chùa Cầu (Lai Viễn Kiều) được thương nhân Nhật Bản xây dựng đầu thế kỷ XVII với mái ngói âm dương cong vút và gian thờ Bắc Đế Trấn Vũ độc đáo.',
    travelTips: [
      'Nên đi bộ hoặc đạp xe vào khung giờ 6:00–8:00 sáng để ngắm phố cổ vắng lặng, ánh nắng vàng chiếu lên tường rêu phong cực đẹp.',
      'Buổi tối sau 18:00 là thời điểm đèn lồng lên đèn lung linh nhất bên bờ sông Hoài.',
      'Học sinh và du khách có thể mua vé tham quan phố cổ để vào 5 điểm di tích cổ như Chùa Cầu, Nhà cổ Phùng Hưng, Hội quán Quảng Đông.',
    ],
    bestTime: 'Tháng 2 – Tháng 8 (nắng đẹp, ít mưa)',
    ticketNote: '80.000đ / khách Việt (5 điểm di tích)',
    model3DTitle: 'Mô hình 3D Chùa Cầu & Sông Hoài',
    model3DCaption:
      'Xoay góc nhìn 360° để quan sát mái ngói âm dương, vòm cầu gỗ, lồng đèn đỏ và thuyền gỗ trên sông Hoài.',
  },
  {
    id: 'my-son',
    name: 'Thánh địa Mỹ Sơn',
    shortLabel: 'Mỹ Sơn',
    region: 'Huyện Duy Xuyên',
    category: 'Di sản Văn hóa Thế giới',
    image: '/src/assets/images/dest_my_son_sanctuary_1796281888791.jpg',
    highlights: [
      'Quần thể hơn 70 đền tháp Chăm Pa cổ kính giữa thung lũng',
      'Nghệ thuật điêu khắc đá sa thạch tinh xảo',
      'Show múa Apsara huyền bí bên chân tháp cổ',
    ],
    mustTryDishId: 'mi-quang',
    mustTryDishName: 'Mì Quảng Phú Chiêm',
    summary:
      'Trung tâm tôn giáo và kiến trúc vĩ đại nhất của Vương quốc Chăm Pa cổ đại, ẩn mình giữa thung lũng xanh thẳm được bao bọc bởi dãy núi Hòn Đền.',
    historyAndCulture: [
      'Xây dựng liên tục từ thế kỷ IV đến thế kỷ XIII, Thánh địa Mỹ Sơn là nơi hành lễ dâng cúng thần Shiva của các triều đại vua Chăm Pa.',
      'Kỹ thuật xây tháp bằng gạch nung không dùng vữa kết dính thông thường mà vẫn bền vững qua hơn 1.000 năm đến nay vẫn là bí ẩn khiến giới khảo cổ thán phục.',
      'Được UNESCO công nhận là Di sản Văn hóa Thế giới năm 1999, cùng đợt với Phố cổ Hội An.',
    ],
    architectureHighlight:
      'Các ngọn tháp Kalan vươn cao tượng trưng cho đỉnh núi thần Meru, trang trí phù điêu vũ nữ Apsara, hoa văn lá uốn lượn khắc trực tiếp trên gạch nung.',
    travelTips: [
      'Khởi hành từ sáng sớm (7:00–9:30) để tận hưởng không khí mát lành, tia nắng xiên qua sương sớm rất ấn tượng.',
      'Mang giày thể thao êm chân, mũ rộng vành và nước uống vì đường đi bộ giữa các khu tháp B, C, D, G khá rộng.',
      'Đừng bỏ lỡ tiết mục múa Chăm truyền thống diễn ra vào các khung giờ 9:15, 10:15, 14:30 và 15:30 mỗi ngày.',
    ],
    bestTime: 'Sáng sớm (7:00 – 10:30)',
    ticketNote: '100.000đ / khách Việt (gồm xe điện trung chuyển)',
    model3DTitle: 'Mô hình 3D Tháp Chăm Kalan Mỹ Sơn',
    model3DCaption:
      'Khám phá cấu trúc tháp gạch nung nhiều tầng thu nhỏ dần về đỉnh, bệ đá sa thạch và không gian rừng núi bao quanh.',
  },
  {
    id: 'cu-lao-cham',
    name: 'Đảo Cù Lao Chàm',
    shortLabel: 'Cù Lao Chàm',
    region: 'Xã đảo Tân Hiệp',
    category: 'Khu Dự trữ Sinh quyển Thế giới',
    image: '/src/assets/images/dest_cu_lao_cham_1796281887112.jpg',
    highlights: [
      'Lặn ngắm san hô đa sắc tại Bãi Xếp và Hòn Dài',
      'Giếng cổ Chăm Pa 200 năm tuổi không bao giờ cạn',
      'Chợ Tân Hiệp và con đường hoa ngô đồng đỏ rực',
    ],
    mustTryDishId: 'banh-dap',
    mustTryDishName: 'Mực một nắng & Bánh đập Cẩm Nam',
    summary:
      'Cụm đảo xanh ngọc cách đất liền 15 km đường biển, nổi tiếng với rạn san hô nguyên sơ và mô hình "hòn đảo không túi ni-lông" tiên phong của Việt Nam.',
    historyAndCulture: [
      'Cù Lao Chàm gồm 8 hòn đảo nhỏ (lớn nhất là Hòn Lao), từng là trạm dừng chân lấy nước ngọt và trao đổi gốm sứ trên Con đường Tơ lụa trên biển.',
      'Năm 2009, UNESCO công nhận Cù Lao Chàm – Hội An là Khu Dự trữ Sinh quyển Thế giới với hệ sinh thái rừng – biển – rạn san hô phong phú.',
      'Từ năm 2009, người dân và học sinh trên đảo kiên trì thực hiện chiến dịch nói không với túi ni-lông để bảo vệ rùa biển và môi trường đại dương.',
    ],
    architectureHighlight:
      'Giếng cổ Xóm Cấm (Giếng Chăm) hình ống tròn xây bằng gạch cổ theo kỹ thuật không vữa, dù nằm sát bờ biển vẫn cho dòng nước ngọt thanh mát quanh năm.',
    travelTips: [
      'Thời điểm lý tưởng nhất là từ tháng 3 đến tháng 8 khi biển êm, nước trong vắt nhìn thấy đáy.',
      'Tuyệt đối không mang túi ni-lông dùng một lần ra đảo; hãy chuẩn bị bình nước cá nhân và túi vải.',
      'Đi cano cao tốc từ cảng Cửa Đại chỉ mất khoảng 15–20 phút (nếu dễ say sóng hãy ngồi hàng ghế giữa trở về sau).',
    ],
    bestTime: 'Tháng 3 – Tháng 8 (mùa biển lặng)',
    ticketNote: '70.000đ phí tham quan đảo + vé cano',
    model3DTitle: 'Mô hình 3D Vịnh Đảo Cù Lao Chàm',
    model3DCaption:
      'Quan sát địa hình đảo núi xanh, ngọn hải đăng dẫn tàu, bãi cát cong và thuyền đánh cá neo đậu trên làn nước ngọc.',
  },
  {
    id: 'bay-mau',
    name: 'Rừng dừa Bảy Mẫu',
    shortLabel: 'Rừng Dừa',
    region: 'Xã Cẩm Thanh, Hội An',
    category: 'Du lịch Sinh thái & Lịch sử',
    image: '/src/assets/images/dest_bay_mau_coconut_1796281888836.jpg',
    highlights: [
      'Chèo thuyền thúng len lỏi giữa rặng dừa nước xanh mướt',
      'Xem nghệ nhân biểu diễn lắc thúng chai điêu luyện',
      'Tự tay làm nhẫn, châu chấu và mũ lá dừa truyền thống',
    ],
    mustTryDishId: 'che-bap',
    mustTryDishName: 'Chè bắp Cẩm Nam',
    summary:
      'Được ví như "miền Tây thu nhỏ giữa lòng phố Hội", nơi những con lạch nước lợ hiền hòa ôm ấp hơn 100 ha rừng dừa nước bạt ngàn.',
    historyAndCulture: [
      'Cách đây hơn 200 năm, cư dân miền Tây Nam Bộ mang giống dừa nước về trồng tại vùng cửa sông Thu Bồn, ban đầu rộng 7 mẫu nên có tên Rừng dừa Bảy Mẫu.',
      'Trong hai cuộc kháng chiến, rừng dừa là căn cứ địa cách mạng kiên trung che chở cho bộ đội và du kích địa phương.',
      'Ngày nay, bà con Cẩm Thanh gìn giữ nghề đan thuyền thúng nan tre và phát triển du lịch sinh thái cộng đồng thân thiện môi trường.',
    ],
    architectureHighlight:
      'Những chiếc thuyền thúng tròn đường kính khoảng 1,8 m đan hoàn toàn bằng nan tre, quét nhựa dầu rái chống thấm giúp di chuyển linh hoạt qua kênh rạch hẹp.',
    travelTips: [
      'Nên đi vào buổi sáng (8:00–10:00) hoặc chiều mát (15:30–17:00) để tránh nắng gắt và cảm nhận gió sông mát rượi.',
      'Mang theo nón lá (thường được người chèo thúng phát miễn phí), kem chống nắng và giữ chắc điện thoại khi xem màn xoay thúng.',
      'Các bạn học sinh có thể kết hợp thăm làng rau Trà Quế gần đó để trải nghiệm một ngày làm nông dân xứ Quảng.',
    ],
    bestTime: 'Buổi sáng hoặc chiều muộn quanh năm',
    ticketNote: '30.000đ vé vào cổng + khoảng 150.000đ/thúng (2 khách)',
    model3DTitle: 'Mô hình 3D Kênh Dừa & Thuyền Thúng',
    model3DCaption:
      'Ngắm nhìn những rặng dừa nước xòe tán bên dòng kênh xanh cùng chiếc thuyền thúng nan tre đặc trưng vùng Cẩm Thanh.',
  },
  {
    id: 'thanh-ha',
    name: 'Làng gốm Thanh Hà',
    shortLabel: 'Thanh Hà',
    region: 'Phường Thanh Hà, Hội An',
    category: 'Di sản Nghề Thủ công Truyền thống',
    illustrationKey: 'thanh-ha',
    highlights: [
      'Làng nghề gốm 500 năm tuổi bên bờ sông Thu Bồn',
      'Tự tay chuốt bàn xoay tạo hình chén, lọ đất nung',
      'Công viên Đất Nung với mô hình kỳ quan thế giới bằng gốm',
    ],
    mustTryDishId: 'com-ga',
    mustTryDishName: 'Cơm gà phố Hội',
    summary:
      'Nơi đôi bàn tay tài hoa của nghệ nhân xứ Quảng biến đất sét nâu sông Thu Bồn thành những sản phẩm gốm mộc giản dị mà bền chắc suốt nửa thiên niên kỷ.',
    historyAndCulture: [
      'Hình thành từ cuối thế kỷ XV do những lưu dân từ Thanh Hóa – Nghệ An mang nghề gốm vào định cư ven sông Thu Bồn.',
      'Gốm Thanh Hà từng nổi tiếng khắp vùng với sản phẩm gạch ngói cung đình, nồi đất, bình vôi, tò he con giống 12 con giáp.',
      'Năm 2019, Nghề gốm Thanh Hà được Bộ Văn hóa, Thể thao và Du lịch ghi danh là Di sản Văn hóa Phi vật thể Quốc gia.',
    ],
    architectureHighlight:
      'Lò nung bầu truyền thống đắp bằng gạch đất nung hình vòm cong, sử dụng củi đốt liên tục nhiều ngày tạo nên sắc đỏ cam hoặc xám tro tự nhiên không tráng men.',
    travelTips: [
      'Chỉ cách trung tâm Phố cổ Hội An khoảng 3 km về phía tây, rất thuận tiện đạp xe dọc theo đường ven sông Thu Bồn.',
      'Mỗi vé vào làng đã bao gồm trải nghiệm tự nặn gốm bằng bàn xoay và tặng một món quà tò he đất nung nhỏ xinh.',
      'Ghé thăm Công viên Đất Nung Thanh Hà ngay đầu làng để chụp ảnh cùng phiên bản thu nhỏ của các công trình nổi tiếng Việt Nam và thế giới.',
    ],
    bestTime: 'Quanh năm (đẹp nhất vào buổi sáng)',
    ticketNote: '35.000đ / khách (tặng quà tò he gốm)',
    model3DTitle: 'Mô hình 3D Lò Gốm & Bàn Xoay Thanh Hà',
    model3DCaption:
      'Quan sát lò gạch vòm truyền thống, bàn xoay chuốt gốm thủ công và các chum vại đất nung đỏ au dưới nắng.',
  },
];

export const CULINARY_ITEMS: CulinaryItem[] = [
  {
    id: 'cao-lau',
    name: 'Cao lầu Hội An',
    origin: 'Phố cổ Hội An',
    priceRange: '35.000đ – 55.000đ / tô',
    image: '/src/assets/images/food_cao_lau_hoian_1796281888584.jpg',
    shortDesc:
      'Sợi mì vàng dai giòn độc nhất vô nhị hòa quyện thịt xá xíu đậm đà, tóp mỡ chiên giòn và rau sống Trà Quế.',
    flavorProfile:
      'Sợi cao lầu to, dẻo dai sần sật, thấm hương thơm ngũ vị hương từ nước xá xíu sền sệt. Vị mặn ngọt hài hòa cân bằng hoàn hảo với vị cay thanh của rau cải non và tương ớt xào Hội An.',
    localSpots: [
      {
        name: 'Cao lầu Bà Bé',
        address: 'Khu ẩm thực Chợ Hội An, Trần Phú',
        note: 'Mở cửa 14:00 – 21:00, hương vị truyền thống lâu đời giá bình dân.',
      },
      {
        name: 'Cao lầu Không Gian Xanh',
        address: '687 Hai Bà Trưng, Hội An',
        note: 'Sợi mì tự làm thủ công bằng nước giếng Bá Lễ, không gian thoáng đãng.',
      },
    ],
    simpleRecipe: [
      'Ngâm gạo thơm với nước tro củi tràm Cù Lao Chàm (hoặc dùng sợi cao lầu khô ngâm mềm rồi hấp chín) để tạo độ dai và màu vàng hổ phách.',
      'Ướp thịt nạc vai heo với ngũ vị hương, tỏi băm, nước tương, đường vàng và chút mật ong trong 30 phút rồi áp chảo cháy cạnh, rim nhỏ lửa cho sánh nước sốt.',
      'Cắt vuông bột mì chiên vàng giòn làm da heo chiên giòn (hoặc dùng bánh đa chiên).',
      'Xếp giá trụng, sợi mì hấp nóng, thái lát xá xíu lên trên, chan 3–4 muỗng nước sốt rim thịt (không chan ngập nước như phở) và rắc rau thơm.',
    ],
    howToEnjoy:
      'Trộn đều tô mì cùng rau đắng, cải con, giá sống, vắt thêm một lát chanh tươi và thêm nửa muỗng tương ớt xào Hội An để dậy trọn hương vị.',
    culinaryTip:
      'Bí quyết tạo nên Cao lầu đúng điệu nằm ở nước tro nấu từ củi tràm Cù Lao Chàm và nguồn nước ngọt giếng cổ Bá Lễ ngay trong lòng phố Hội.',
  },
  {
    id: 'mi-quang',
    name: 'Mì Quảng Phú Chiêm',
    origin: 'Điện Bàn & Duy Xuyên',
    priceRange: '30.000đ – 50.000đ / tô',
    image: '/src/assets/images/food_mi_quang_1796281888340.jpg',
    shortDesc:
      'Linh hồn ẩm thực xứ Quảng với sợi mì tráng tay nhuộm nghệ vàng ươm, tôm thịt kho đậm nhưn và bánh tráng nướng giòn rụm.',
    flavorProfile:
      'Nước nhưn sánh đậm, béo thơm dầu phộng phi hành nén (củ nén đặc sản miền Trung), kết hợp vị ngọt của tôm sông, trứng cút, đậu phộng rang bùi và độ giòn tan của bánh tráng mè đen.',
    localSpots: [
      {
        name: 'Mì Quảng Ông Hai',
        address: '6A Trương Minh Lượng, Hội An',
        note: 'Nổi tiếng với tô mì tôm thịt trứng cút và rau sống 9 loại tươi giòn.',
      },
      {
        name: 'Làng Mì Quảng Phú Chiêm',
        address: 'Phường Điện Phương, Thị xã Điện Bàn',
        note: 'Thủ phủ mì Quảng truyền thống với tôm đất, thịt ba chỉ và cua đồng.',
      },
    ],
    simpleRecipe: [
      'Phi thơm củ nén giã dập (hoặc hành tím) với dầu phộng, cho tôm tươi và thịt ba chỉ cắt miếng vào xào săn cùng bột nghệ, nước mắm ngon và hạt nêm.',
      'Đổ lượng nước vừa xăm xắp mặt thịt tôm, đun liu riu 15 phút cho ra nước ngọt đậm đà rồi thả trứng cút đã luộc bóc vỏ vào.',
      'Chần nhanh sợi mì Quảng qua nước sôi cho ráo rồi xếp vào tô cùng bắp chuối bào và xà lách bên dưới.',
      'Chan nước nhưn vừa đủ ngập khoảng 1/3 tô mì, rắc đậu phộng rang giã dập, hành lá và bẻ bánh tráng nướng ăn kèm.',
    ],
    howToEnjoy:
      'Bẻ nhỏ bánh tráng mè nướng thả vào tô, ăn kèm bắp chuối bào mỏng, rau húng lủi, cắn thêm một trái ớt xanh xiêm cay nồng đặc trưng của người Quảng.',
    culinaryTip:
      'Khác với phở hay bún bò chan đầy nước lèo, Mì Quảng chỉ chan lượng nước nhưn ít để giữ nguyên độ đậm đà và hương thơm dầu phộng.',
  },
  {
    id: 'com-ga',
    name: 'Cơm gà phố Hội',
    origin: 'Phố cổ Hội An',
    priceRange: '35.000đ – 60.000đ / dĩa',
    illustrationKey: 'com-ga',
    shortDesc:
      'Hạt cơm tơi dẻo nấu bằng nước luộc gà và nghệ tươi, ăn cùng gà ta xé phay bóp hành tây, rau răm và gỏi đu đủ chua ngọt.',
    flavorProfile:
      'Béo ngậy mà không ngán nhờ hạt cơm dẻo thơm mùi lá dứa và mỡ gà, hòa cùng thịt gà ta da vàng giòn thịt dai ngọt, điểm xuyết vị chua thanh của đồ chua và cay dịu của tương ớt.',
    localSpots: [
      {
        name: 'Cơm gà Bà Buội',
        address: '22 Phan Châu Trinh, Hội An',
        note: 'Quán cơm gà trứ danh hơn 70 năm tuổi, luôn đông khách từ trưa đến tối.',
      },
      {
        name: 'Cơm gà Xí',
        address: '47/2 Trần Hưng Đạo, Hội An',
        note: 'Quán nhỏ trong hẻm được học sinh, sinh viên và người địa phương yêu thích.',
      },
    ],
    simpleRecipe: [
      'Luộc gà ta với gừng đập dập và một ít bột nghệ cho da vàng óng; giữ lại phần nước luộc gà.',
      'Vo sạch gạo dẻo, xào sơ gạo với chút tỏi băm và mỡ gà rồi nấu chín bằng nước luộc gà vừa đủ.',
      'Xé phay thịt gà thành miếng vừa ăn, trộn đều cùng hành tây thái mỏng ngâm đá, rau răm, muối tiêu chanh.',
      'Ép cơm ra dĩa, xếp thịt gà trộn, gỏi đu đủ cà rốt và chén nước mắm gừng tỏi ớt bên cạnh.',
    ],
    howToEnjoy:
      'Chan một ít nước sốt lòng gà (nước mạ) ấm nóng lên cơm, ăn kèm chén canh cải xanh nấu gừng nóng hổi.',
    culinaryTip:
      'Nên ghé các quán cơm gà phố Hội vào khoảng 11:00 trưa hoặc 17:30 chiều để thưởng thức mẻ cơm mới nấu tơi xốp nhất.',
  },
  {
    id: 'banh-dap',
    name: 'Bánh đập & Hến xào',
    origin: 'Cồn Hến Cẩm Nam, Hội An',
    priceRange: '25.000đ – 40.000đ / phần',
    illustrationKey: 'banh-dap',
    shortDesc:
      'Món ăn vặt dân dã trứ danh: lớp bánh ướt mềm mịn kẹp giữa hai mặt bánh tráng nướng giòn, chấm mắm nêm ăn kèm hến xào xúc bánh đa.',
    flavorProfile:
      'Sự đối lập thú vị giữa lớp vỏ bánh tráng nướng giòn rụm và ruột bánh ướt mát mềm, bùng nổ vị thơm nồng của mắm nêm pha thơm dứa, tỏi ớt cùng thịt hến sông Thu Bồn ngọt lịm.',
    localSpots: [
      {
        name: 'Quán Bánh đập Bà Già',
        address: 'Thôn 1, Cẩm Nam, Hội An',
        note: 'Nằm ngay bên kia cầu Cẩm Nam, view sông thoáng mát rất được giới trẻ chuộng.',
      },
      {
        name: 'Quán Có Ngay',
        address: 'Đường Nguyễn Tri Phương, Cẩm Nam',
        note: 'Phục vụ combo bánh đập, hến xào đậu phộng và chè bắp nóng.',
      },
    ],
    simpleRecipe: [
      'Chuẩn bị bánh tráng mè nướng chín giòn và lá bánh ướt mỏng mới tráng còn mềm dẻo.',
      'Đặt lá bánh ướt lên giữa hai miếng bánh tráng nướng, ấn nhẹ cho dính vào nhau rồi dùng tay đập nhẹ để bánh vỡ thành miếng vừa ăn.',
      'Phi thơm hành tím và sả băm, cho thịt hến sông đã đãi sạch vào xào nhanh tay với rau răm, đậu phộng rang và sa tế.',
      'Pha mắm nêm ngon với thơm (dứa) băm nhuyễn, đường, tỏi ớt băm và vài giọt nước cốt chanh.',
    ],
    howToEnjoy:
      'Đặt tay lên mặt bánh đập gõ nhẹ cho vỡ giòn ("đập bánh"), kẹp thêm muỗng hến xào rau răm rồi chấm ngập vào chén mắm nêm đậm đà.',
    culinaryTip:
      'Sau khi đạp xe qua cầu Cẩm Nam vào buổi xế chiều, bạn có thể thưởng thức liền mạch bộ đôi Bánh đập – Hến xào và kết thúc bằng ly Chè bắp ngọt dịu.',
  },
  {
    id: 'che-bap',
    name: 'Chè bắp Cẩm Nam',
    origin: 'Cồn Cẩm Nam, Hội An',
    priceRange: '15.000đ – 25.000đ / ly',
    illustrationKey: 'che-bap',
    shortDesc:
      'Món chè thanh mát nấu từ bắp nếp non trồng trên đất phù sa sông Thu Bồn, sánh mịn tự nhiên mà không cần nước cốt dừa béo ngậy.',
    flavorProfile:
      'Vị ngọt thanh tao của sữa bắp non hòa cùng hương lá dứa dịu nhẹ, hạt bắp dẻo mềm tan trong miệng, ăn nóng hay thêm đá bào đều sảng khoái.',
    localSpots: [
      {
        name: 'Gánh chè cô Nga',
        address: 'Ngã tư Trần Phú – Hoàng Văn Thụ, Hội An',
        note: 'Bán từ 15:00 đến tối, chè nấu mới mỗi ngày thơm lừng hương bắp non.',
      },
      {
        name: 'Các quán chè Cồn Cẩm Nam',
        address: 'Khu vực Cẩm Nam, Hội An',
        note: 'Bắp hái trực tiếp tại bãi bồi sông Thu Bồn ngay trong buổi sáng.',
      },
    ],
    simpleRecipe: [
      'Chọn bắp nếp non tươi, bào mỏng hạt bắp rồi giữ lại phần lõi bắp để nấu nước dùng ngọt tự nhiên.',
      'Luộc lõi bắp với bó lá dứa khoảng 15 phút rồi vớt bỏ lõi.',
      'Cho phần hạt bắp bào vào nồi nước lá dứa nấu lửa vừa, khuấy nhẹ tay để tinh bột bắp tự sánh mịn, thêm đường phèn vừa khẩu vị.',
      'Múc ra chén, chan thêm chút nước cốt dừa nấu loãng (tùy chọn) và rắc mè rang vàng.',
    ],
    howToEnjoy:
      'Vào ngày nắng nóng có thể thêm đá bào mát lạnh; vào tối mưa se lạnh phố Hội, thưởng thức chén chè bắp nóng hổi là tuyệt vời nhất.',
    culinaryTip:
      'Bắp trồng ở đất phù sa Cẩm Nam nổi tiếng dẻo và thơm ngọt hơn hẳn nhờ được bồi đắp tự nhiên bởi dòng sông Thu Bồn quanh năm.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Di sản UNESCO',
    question:
      'Tỉnh Quảng Nam tự hào sở hữu hai Di sản Văn hóa Thế giới được UNESCO công nhận cùng vào năm 1999. Đó là hai địa danh nào?',
    options: [
      'Phố cổ Hội An và Đảo Cù Lao Chàm',
      'Phố cổ Hội An và Thánh địa Mỹ Sơn',
      'Thánh địa Mỹ Sơn và Rừng dừa Bảy Mẫu',
      'Làng gốm Thanh Hà và Phố cổ Hội An',
    ],
    correctIndex: 1,
    explanation:
      'Chính xác! Tháng 12/1999, cả Đô thị cổ Hội An và Khu đền tháp Thánh địa Mỹ Sơn đều được UNESCO vinh danh là Di sản Văn hóa Thế giới.',
  },
  {
    id: 2,
    topic: 'Ẩm thực đặc sản',
    question:
      'Bí quyết đặc biệt nào giúp sợi mì Cao lầu Hội An có độ dai giòn và màu vàng hổ phách độc đáo mà khó nơi nào bắt chước được?',
    options: [
      'Ngâm gạo với nước tro củi tràm Cù Lao Chàm và dùng nước giếng Bá Lễ',
      'Trộn bột mì với trứng vịt muối và nước dừa xiêm',
      'Phơi sợi mì dưới nắng biển Cửa Đại suốt 3 ngày',
      'Nhuộm sợi mì bằng nghệ tươi và dầu phộng',
    ],
    correctIndex: 0,
    explanation:
      'Quá chuẩn! Người làm cao lầu truyền thống dùng tro từ củi tràm ở Cù Lao Chàm hòa vào nước giếng cổ Bá Lễ để ngâm gạo xay bột, tạo độ giòn dai đặc trưng.',
  },
  {
    id: 3,
    topic: 'Kiến trúc lịch sử',
    question:
      'Biểu tượng kiến trúc nào ở Phố cổ Hội An được các thương nhân Nhật Bản góp công xây dựng vào đầu thế kỷ XVII bắc qua một nhánh sông Hoài?',
    options: [
      'Hội quán Phúc Kiến',
      'Nhà cổ Tấn Ký',
      'Chùa Cầu (Lai Viễn Kiều)',
      'Tháp Bằng An',
    ],
    correctIndex: 2,
    explanation:
      'Đúng rồi! Chùa Cầu (còn gọi là Cầu Nhật Bản hay Lai Viễn Kiều) là công trình biểu tượng của Hội An, thậm chí còn được in trên tờ tiền 20.000đ của Việt Nam.',
  },
  {
    id: 4,
    topic: 'Sinh thái & Cộng đồng',
    question:
      'Khi tham quan Đảo Cù Lao Chàm, du khách và học sinh được khuyến khích thực hiện hành động bảo vệ môi trường nào nổi tiếng cả nước?',
    options: [
      'Chỉ di chuyển bằng xe đạp điện trên biển',
      'Nói không với túi ni-lông và nhựa dùng một lần',
      'Không mang theo máy ảnh ra đảo',
      'Tắt toàn bộ đèn vào ban ngày',
    ],
    correctIndex: 1,
    explanation:
      'Tuyệt vời! Từ năm 2009, Cù Lao Chàm là xã đảo tiên phong tại Việt Nam nói không với túi ni-lông để bảo vệ rùa biển và hệ sinh thái rạn san hô.',
  },
  {
    id: 5,
    topic: 'Hương vị xứ Quảng',
    question:
      'Loại củ gia vị đặc trưng nào thường được người Quảng Nam giã dập phi với dầu phộng để tạo hương thơm nức mũi cho nồi nước nhưn Mì Quảng?',
    options: [
      'Củ riềng',
      'Củ sả',
      'Củ nén (hành tăm)',
      'Củ hồi',
    ],
    correctIndex: 2,
    explanation:
      'Chính xác! Củ nén (miền Bắc gọi là hành tăm) phi với dầu phộng tạo nên hương thơm cay ấm đặc trưng không thể thiếu trong món Mì Quảng chuẩn vị.',
  },
];
