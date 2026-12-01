export interface ProfileField {
  label: string;
  value: string;
}

export interface SmartCriteria {
  key: string;
  detail: string;
}

export interface ShortTermGoal {
  id: string;
  label: string;
  title: string;
  criteria: SmartCriteria[];
}

export interface LongTermGoal {
  id: string;
  timeframe: string;
  label: string;
  title: string;
  description: string;
}

export interface CompetencyItem {
  id: string;
  title: string;
  percentage: number;
  description: string;
}

export interface DiplomaItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imagePlaceholder: string;
}

export interface ActivityItem {
  id: string;
  category: string;
  title: string;
  timeOrOrg: string;
  description: string;
  imageUrl: string;
  imagePlaceholder: string;
}

export interface SwotItem {
  id: 'strengths' | 'weaknesses' | 'opportunities' | 'threats';
  code: 'S' | 'W' | 'O' | 'T';
  title: string;
  vietnameseTitle: string;
  summary: string;
  points: string[];
}

export interface SwotAnalysisPoint {
  title: string;
  description: string;
}

export interface CoreCompetencyReflection {
  title: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  caption: string;
  imageUrl: string;
  imagePlaceholder: string;
}

export interface PortfolioData {
  header: {
    brandText: string;
    majorBadge: string;
    portfolioTitle: string;
    subtitle: string;
  };
  profile: {
    fullName: string;
    displayName: string;
    avatarUrl: string;
    avatarPlaceholder: string;
    fields: ProfileField[];
    motto: string;
    mottoAuthor: string;
    shortIntro: string;
  };
  goals: {
    shortTerm: ShortTermGoal[];
    longTerm: LongTermGoal[];
  };
  competencies: CompetencyItem[];
  achievements: {
    diplomas: DiplomaItem[];
    activities: ActivityItem[];
  };
  swot: {
    items: SwotItem[];
    analysisHeading: string;
    analysisPoints: SwotAnalysisPoint[];
  };
  reflection: {
    overview: string;
    coreCompetenciesHeading: string;
    coreCompetencies: CoreCompetencyReflection[];
    schoolValuesParagraph: string;
    futureExpectationHeading: string;
    futureExpectation: string;
    photos: GalleryPhoto[];
  };
  contact: {
    thankYouTitle: string;
    thankYouNote: string;
    email: string;
    phone: string;
    location: string;
  };
}

/**
 * HƯỚNG DẪN CHỈNH SỬA DỮ LIỆU TĨNH:
 * - Bạn chỉ cần thay đổi các nội dung trong file này.
 * - Với hình ảnh: Đặt ảnh vào thư mục `public/images/` rồi điền đường dẫn
 *   ví dụ: `imageUrl: '/images/avatar.jpg'`. Nếu để chuỗi rỗng `''`,
 *   giao diện sẽ tự hiển thị khung chờ ảnh gọn gàng để bạn dễ nhận biết.
 */
export const portfolioData: PortfolioData = {
  header: {
    brandText: 'Hồ Sơ Năng Lực',
    majorBadge: 'Điều dưỡng Đa khoa',
    portfolioTitle: 'PORTFOLIO CÁ NHÂN',
    subtitle: 'Sinh viên Chuyên ngành Điều dưỡng Đa khoa',
  },

  profile: {
    fullName: '[Họ và tên của bạn]',
    displayName: '[Tên của bạn]',
    avatarUrl: '', // Ví dụ: '/images/avatar.jpg'
    avatarPlaceholder: 'Ảnh chân dung cá nhân (khuyên dùng tỷ lệ 3:4)',
    fields: [
      { label: 'Họ và tên', value: '[Nhập họ và tên]' },
      { label: 'Giới tính', value: '[Nam / Nữ]' },
      { label: 'Ngày sinh', value: '[DD/MM/YYYY]' },
      { label: 'Nơi ở', value: '[Tỉnh / Thành phố]' },
      { label: 'MSSV', value: '[Mã số sinh viên]' },
      { label: 'Lớp', value: '[Cử nhân Điều dưỡng ...]' },
      { label: 'Ngành học', value: 'Điều dưỡng Đa khoa' },
      { label: 'Trường', value: '[Khoa / Trường Đại học của bạn]' },
      { label: 'Số điện thoại', value: '[0xxx xxx xxx]' },
      { label: 'Email', value: '[emailcuaban@gmail.com]' },
    ],
    motto: '[Nhập châm ngôn sống của bạn — Ví dụ: “Chậm cũng được, miễn là không dừng lại.”]',
    mottoAuthor: '[Tên tác giả]',
    shortIntro:
      '[Viết đoạn giới thiệu ngắn 3–5 câu về bản thân: Lý do bạn chọn theo đuổi ngành Điều dưỡng đa khoa, tinh thần trách nhiệm, sự kiên nhẫn trong chăm sóc người bệnh và định hướng rèn luyện kiến thức, kỹ năng, thái độ nghề nghiệp trong quá trình học tập.]',
  },

  goals: {
    shortTerm: [
      {
        id: 'st-1',
        label: 'Mục tiêu 1',
        title: '[Ví dụ: Đạt chứng chỉ ngoại ngữ / Chứng chỉ chuyên môn]',
        criteria: [
          { key: 'Cụ thể (S)', detail: '[Mô tả mục tiêu cụ thể cần đạt được]' },
          { key: 'Đo lường (M)', detail: '[Minh chứng hoặc kết quả cụ thể để đánh giá]' },
          { key: 'Khả thi (A)', detail: '[Kế hoạch hành động hằng ngày/hằng tuần]' },
          { key: 'Phù hợp (R)', detail: '[Ý nghĩa đối với việc học và nghề Điều dưỡng]' },
          { key: 'Thời hạn (T)', detail: '[Mốc thời gian dự kiến hoàn thành]' },
        ],
      },
      {
        id: 'st-2',
        label: 'Mục tiêu 2',
        title: '[Ví dụ: Hoàn thành chương trình học và tốt nghiệp đúng hạn]',
        criteria: [
          { key: 'Cụ thể (S)', detail: '[Hoàn thành đầy đủ các học phần lý thuyết và lâm sàng]' },
          { key: 'Đo lường (M)', detail: '[Đạt đủ số tín chỉ và chuẩn đầu ra của chương trình]' },
          { key: 'Khả thi (A)', detail: '[Lập kế hoạch học tập và ôn tập theo từng học kỳ]' },
          { key: 'Phù hợp (R)', detail: '[Mục tiêu cốt lõi để bước vào hành nghề]' },
          { key: 'Thời hạn (T)', detail: '[Đúng thời gian đào tạo của nhà trường]' },
        ],
      },
    ],
    longTerm: [
      {
        id: 'lt-1',
        timeframe: '[Năm 1 sau tốt nghiệp]',
        label: 'Mốc 1',
        title: '[Hoàn thiện hồ sơ & Chứng chỉ hành nghề]',
        description:
          '[Mô tả kế hoạch thực hành sau tốt nghiệp để đủ điều kiện cấp chứng chỉ/giấy phép hành nghề điều dưỡng theo quy định của Bộ Y tế.]',
      },
      {
        id: 'lt-2',
        timeframe: '[2 – 3 năm tới]',
        label: 'Mốc 2',
        title: '[Ổn định công việc lâm sàng]',
        description:
          '[Làm việc đúng chuyên ngành tại bệnh viện hoặc cơ sở y tế phù hợp, tích lũy kinh nghiệm thực hành và nâng cao tay nghề chăm sóc người bệnh.]',
      },
      {
        id: 'lt-3',
        timeframe: '[3 – 5+ năm tới]',
        label: 'Mốc 3',
        title: '[Phát triển nghề nghiệp bền vững]',
        description:
          '[Tiếp tục học tập chuyên sâu, bồi dưỡng kiến thức và kỹ năng chuyên môn, hướng tới trở thành điều dưỡng chuyên khoa hoặc đảm nhiệm vị trí chuyên môn cao hơn.]',
      },
    ],
  },

  competencies: [
    {
      id: 'knowledge',
      title: 'Kiến thức',
      percentage: 85,
      description:
        '[Mô tả mức độ nắm vững kiến thức nền tảng, điều dưỡng cơ sở, nguyên tắc chăm sóc, an toàn người bệnh, kiểm soát nhiễm khuẩn và tinh thần tự học.]',
    },
    {
      id: 'skills',
      title: 'Kỹ năng',
      percentage: 90,
      description:
        '[Mô tả khả năng thực hiện các kỹ thuật điều dưỡng cơ bản, tuân thủ quy trình vô khuẩn, kỹ năng giao tiếp với người bệnh và phối hợp làm việc nhóm.]',
    },
    {
      id: 'attitude',
      title: 'Thái độ',
      percentage: 100,
      description:
        '[Mô tả tinh thần nghiêm túc, trách nhiệm, sự tôn trọng người bệnh, tuân thủ y đức và thái độ cầu thị trong học tập cũng như thực hành lâm sàng.]',
    },
  ],

  achievements: {
    diplomas: [
      {
        id: 'dip-1',
        title: '[Bằng tốt nghiệp / Chứng nhận học tập 1]',
        subtitle: '[Ví dụ: Bằng tốt nghiệp Trung học Phổ thông — Năm 20xx]',
        imageUrl: '', // Ví dụ: '/images/bang-tot-nghiep-1.jpg'
        imagePlaceholder: 'Chèn ảnh mặt trước bằng cấp / giấy khen',
      },
      {
        id: 'dip-2',
        title: '[Bằng tốt nghiệp / Chứng nhận học tập 2]',
        subtitle: '[Ví dụ: Mặt trong bằng tốt nghiệp / Bảng điểm / Chứng chỉ]',
        imageUrl: '', // Ví dụ: '/images/bang-tot-nghiep-2.jpg'
        imagePlaceholder: 'Chèn ảnh chi tiết bằng cấp / chứng chỉ',
      },
    ],
    activities: [
      {
        id: 'act-1',
        category: 'Tình nguyện cộng đồng',
        title: '[Ví dụ: Hiến máu tình nguyện]',
        timeOrOrg: '[Thời gian • Đơn vị tổ chức]',
        description:
          '[Mô tả ngắn về hoạt động hiến máu hoặc hoạt động vì sức khỏe cộng đồng mà bạn đã tham gia và chứng nhận đạt được.]',
        imageUrl: '', // Ví dụ: '/images/hien-mau.jpg'
        imagePlaceholder: 'Ảnh giấy chứng nhận hiến máu / hoạt động',
      },
      {
        id: 'act-2',
        category: 'Hoạt động tập thể',
        title: '[Ví dụ: Tình nguyện 1-6 cùng tập thể lớp]',
        timeOrOrg: '[Thời gian • Địa điểm]',
        description:
          '[Mô tả ngắn về vai trò của bạn trong các chương trình thiện nguyện, chăm sóc trẻ em hoặc hoạt động phong trào của lớp/khoa.]',
        imageUrl: '', // Ví dụ: '/images/tinh-nguyen-lop.jpg'
        imagePlaceholder: 'Ảnh kỷ niệm hoạt động cùng tập thể lớp',
      },
      {
        id: 'act-3',
        category: 'Chứng nhận nhân ái',
        title: '[Ví dụ: Chứng nhận hiến tóc / Thiện nguyện]',
        timeOrOrg: '[Thời gian • Chương trình]',
        description:
          '[Mô tả ý nghĩa hoạt động và sự đóng góp của bạn đối với cộng đồng hoặc bệnh nhân.]',
        imageUrl: '', // Ví dụ: '/images/chung-nhan-hien-toc.jpg'
        imagePlaceholder: 'Ảnh giấy chứng nhận tham gia chương trình',
      },
      {
        id: 'act-4',
        category: 'Hoạt động học thuật',
        title: '[Ví dụ: Tham gia CLB / Cuộc thi học thuật]',
        timeOrOrg: '[Thời gian • Đơn vị]',
        description:
          '[Mô tả các cuộc thi, hội thảo chuyên đề hoặc chương trình phát triển kỹ năng sinh viên bạn đã tham gia.]',
        imageUrl: '', // Ví dụ: '/images/hoc-thuat.jpg'
        imagePlaceholder: 'Ảnh chứng nhận học thuật / sự kiện',
      },
    ],
  },

  swot: {
    items: [
      {
        id: 'strengths',
        code: 'S',
        title: 'Strengths',
        vietnameseTitle: 'Điểm mạnh',
        summary: '[Tóm tắt ngắn thế mạnh cốt lõi của bản thân trong học tập và lâm sàng.]',
        points: [
          '[Tinh thần trách nhiệm, thái độ nghiêm túc và ý thức tuân thủ y đức.]',
          '[Khả năng thích nghi, chủ động cải thiện phương pháp học và quản lý thời gian.]',
          '[Thực hiện tốt kỹ năng điều dưỡng cơ bản, quy trình vô khuẩn và an toàn người bệnh.]',
          '[Giao tiếp phù hợp với người bệnh và phối hợp tốt trong nhóm chăm sóc.]',
        ],
      },
      {
        id: 'weaknesses',
        code: 'W',
        title: 'Weaknesses',
        vietnameseTitle: 'Điểm hạn chế',
        summary: '[Nhận diện thẳng thắn những mặt cần cải thiện để phát triển chuyên môn.]',
        points: [
          '[Kinh nghiệm xử lý các tình huống lâm sàng phức tạp chưa thật sự phong phú.]',
          '[Đôi lúc cần thêm thời gian quan sát trước khi đưa ra quyết định độc lập.]',
          '[Trình độ tiếng Anh chuyên ngành cần nâng cao để đọc tài liệu quốc tế.]',
        ],
      },
      {
        id: 'opportunities',
        code: 'O',
        title: 'Opportunities',
        vietnameseTitle: 'Cơ hội',
        summary: '[Những thuận lợi từ môi trường đào tạo, thực tập và nhu cầu xã hội.]',
        points: [
          '[Chương trình đào tạo bài bản, chú trọng thực hành lâm sàng tại bệnh viện.]',
          '[Tiếp cận môi trường làm việc thực tế, rèn luyện tác phong điều dưỡng chuyên nghiệp.]',
          '[Nhu cầu nhân lực điều dưỡng ngày càng tăng, mở ra nhiều cơ hội việc làm ổn định.]',
        ],
      },
      {
        id: 'threats',
        code: 'T',
        title: 'Threats',
        vietnameseTitle: 'Thách thức',
        summary: '[Những áp lực khách quan của ngành nghề và yêu cầu nâng cao năng lực.]',
        points: [
          '[Yêu cầu cao về thể lực, sự bền bỉ tinh thần và trách nhiệm với sức khỏe người bệnh.]',
          '[Cường độ thực hành lâm sàng và áp lực học tập chuyên ngành y khoa.]',
          '[Yêu cầu cập nhật kiến thức, quy trình chuyên môn liên tục và tính cạnh tranh nghề nghiệp.]',
        ],
      },
    ],
    analysisHeading: 'Phân tích & Định hướng hành động từ SWOT',
    analysisPoints: [
      {
        title: 'Phát huy Điểm mạnh — Tận dụng Cơ hội (S-O)',
        description:
          '[Giữ vững thái độ nghiêm túc và nền tảng kỹ năng cơ bản để tận dụng tối đa các đợt thực tập bệnh viện, chủ động học hỏi từ giảng viên và điều dưỡng hướng dẫn.]',
      },
      {
        title: 'Khắc phục Hạn chế — Vượt qua Thách thức (W-T)',
        description:
          '[Xây dựng lộ trình học tiếng Anh chuyên ngành đều đặn, tích lũy kinh nghiệm xử lý ca lâm sàng qua thực tập và rèn luyện sức khỏe thể chất lẫn tinh thần.]',
      },
    ],
  },

  reflection: {
    overview:
      '[Viết đoạn mở đầu bài cảm nghĩ: Nhìn lại hành trình học tập chuyên ngành Điều dưỡng đa khoa một cách nghiêm túc thông qua tự đánh giá và phân tích SWOT. Chia sẻ sự trưởng thành về kiến thức, kỹ năng, kết quả học tập cũng như nhận thức rõ hơn về định hướng nghề nghiệp tương lai.]',
    coreCompetenciesHeading: 'Đối chiếu với Chuẩn năng lực đầu ra ngành Điều dưỡng',
    coreCompetencies: [
      {
        title: '1. Thực hành chăm sóc',
        description:
          '[Cảm nhận về nền tảng kỹ năng lâm sàng, việc tuân thủ quy trình chăm sóc, kiểm soát nhiễm khuẩn và nguyên tắc lấy người bệnh làm trung tâm.]',
      },
      {
        title: '2. Hành nghề theo pháp luật và đạo đức',
        description:
          '[Nhận thức về vai trò của y đức, sự tôn trọng quyền và phẩm giá người bệnh, cũng như tuân thủ quy định chuyên môn trong thực hành.]',
      },
      {
        title: '3. Phát triển nghề nghiệp',
        description:
          '[Xác định tinh thần học tập suốt đời, chủ động cập nhật kiến thức y khoa và hoàn thiện bản thân để phát triển bền vững.]',
      },
    ],
    schoolValuesParagraph:
      '[Chia sẻ về sự đồng điệu giữa giá trị cá nhân của bạn với giá trị cốt lõi của nhà trường — như tác phong chuyên nghiệp, tinh thần chủ động, năng động trong học tập và sẵn sàng tiếp thu cái mới.]',
    futureExpectationHeading: 'Mong đợi tương lai',
    futureExpectation:
      '[Nêu kỳ vọng sau khi tốt nghiệp: hoàn thành chương trình đúng hạn, đạt chứng chỉ hành nghề, có công việc ổn định trong môi trường y tế chuyên nghiệp và góp phần nâng cao chất lượng chăm sóc người bệnh.]',
    photos: [
      {
        id: 'ref-photo-1',
        caption: '[Chú thích ảnh 1 — VD: Tập thể lớp / Bạn bè đồng hành]',
        imageUrl: '', // Ví dụ: '/images/tap-the-lop.jpg'
        imagePlaceholder: 'Chèn ảnh kỷ niệm học tập / tập thể lớp',
      },
      {
        id: 'ref-photo-2',
        caption: '[Chú thích ảnh 2 — VD: Kỷ niệm thực tập lâm sàng tại bệnh viện]',
        imageUrl: '', // Ví dụ: '/images/thuc-tap-lam-sang.jpg'
        imagePlaceholder: 'Chèn ảnh kỷ niệm đi lâm sàng',
      },
    ],
  },

  contact: {
    thankYouTitle: 'Cảm ơn đã dành thời gian theo dõi',
    thankYouNote:
      '[Lời kết ngắn hoặc lời cảm ơn gửi đến giảng viên, đồng nghiệp và nhà tuyển dụng.]',
    email: '[emailcuaban@gmail.com]',
    phone: '[0xxx xxx xxx]',
    location: '[TP. Hồ Chí Minh]',
  },
};
