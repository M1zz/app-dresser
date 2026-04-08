// codegen.js — Full SwiftUI code generation for each template

window.CodeGen = (function() {
  function getTheme() {
    const T = window.TH[window.state.theme];
    return T;
  }

  function getCfg() {
    return window.TABCFG.find(t => t.id === window.state.tabStyle);
  }

  function genTheme() {
    const T = getTheme();
    return `import SwiftUI

struct AppTheme {
    static let primary: Color = .${T.sw}
    static let secondary: Color = ${T.sw2}
    static let background: Color = Color(red: 0.04, green: 0.04, blue: 0.08)
    static let cardBackground: Color = .${T.sw}.opacity(0.12)
}`;
  }

  function genModel() {
    const L = new Set(Object.values(window.state.tabLayouts));
    let m = 'import Foundation\nimport SwiftUI\n\n';

    if (L.has('appstore')) m += `struct AppItem: Identifiable {
    let id = UUID()
    let icon: String
    let name: String
    let subtitle: String

    static let samples: [AppItem] = [
        .init(icon: "camera.fill", name: "PhotoLab", subtitle: "사진 편집기"),
        .init(icon: "headphones", name: "BeatFlow", subtitle: "음악 플레이어"),
        .init(icon: "note.text", name: "NoteWise", subtitle: "스마트 메모"),
        .init(icon: "figure.run", name: "RunTrack", subtitle: "러닝 기록"),
    ]
}

`;
    if (L.has('music')) m += `struct Track: Identifiable {
    let id = UUID()
    let title: String
    let artist: String
    let duration: String

    static let playlist: [Track] = [
        .init(title: "Midnight Drive", artist: "Luna Park", duration: "3:42"),
        .init(title: "Ocean Waves", artist: "Blue Sound", duration: "4:15"),
        .init(title: "City Lights", artist: "Neon Echo", duration: "3:28"),
    ]
}

`;
    if (L.has('weather')) m += `struct HourlyForecast: Identifiable {
    let id = UUID()
    let time: String
    let icon: String
    let temp: String

    static let samples: [HourlyForecast] = [
        .init(time: "지금", icon: "sun.max.fill", temp: "24°"),
        .init(time: "1시", icon: "cloud.sun.fill", temp: "23°"),
        .init(time: "2시", icon: "cloud.fill", temp: "22°"),
        .init(time: "3시", icon: "cloud.rain.fill", temp: "21°"),
        .init(time: "4시", icon: "cloud.heavyrain.fill", temp: "20°"),
    ]
}

struct DailyForecast: Identifiable {
    let id = UUID()
    let day: String
    let icon: String
    let low: String
    let high: String

    static let samples: [DailyForecast] = [
        .init(day: "내일", icon: "cloud.sun.fill", low: "18°", high: "25°"),
        .init(day: "수요일", icon: "cloud.rain.fill", low: "15°", high: "20°"),
        .init(day: "목요일", icon: "sun.max.fill", low: "19°", high: "26°"),
    ]
}

`;
    if (L.has('fitness')) m += `struct Workout: Identifiable {
    let id = UUID()
    let icon: String
    let name: String
    let detail: String
    let calories: String

    static let today: [Workout] = [
        .init(icon: "figure.run", name: "러닝", detail: "5.2km · 32분", calories: "320 kcal"),
        .init(icon: "figure.outdoor.cycle", name: "사이클", detail: "12km · 45분", calories: "280 kcal"),
        .init(icon: "dumbbell.fill", name: "웨이트", detail: "상체 · 50분", calories: "240 kcal"),
    ]
}

struct StatItem: Identifiable {
    let id = UUID()
    let icon: String
    let label: String
    let value: String
}

`;
    if (L.has('chat')) m += `struct ChatItem: Identifiable {
    let id = UUID()
    let name: String
    let avatar: String
    let lastMessage: String
    let time: String
    let unread: Int

    static let samples: [ChatItem] = [
        .init(name: "민지", avatar: "person.circle.fill", lastMessage: "사진 보내줘서 고마워! 📸", time: "오후 2:30", unread: 2),
        .init(name: "수호", avatar: "person.circle.fill", lastMessage: "내일 회의 시간 확인해주세요", time: "오후 1:15", unread: 0),
        .init(name: "하은", avatar: "person.circle.fill", lastMessage: "주말에 같이 카페 갈래?", time: "오전 11:42", unread: 1),
        .init(name: "준서", avatar: "person.circle.fill", lastMessage: "코드 리뷰 완료했습니다!", time: "오전 10:30", unread: 0),
        .init(name: "태영", avatar: "person.circle.fill", lastMessage: "점심 뭐 먹을까요?", time: "어제", unread: 0),
        .init(name: "소연", avatar: "person.circle.fill", lastMessage: "배포 완료! 🎉", time: "어제", unread: 3),
    ]
}

`;
    if (L.has('shop')) m += `struct Product: Identifiable {
    let id = UUID()
    let emoji: String
    let name: String
    let price: String

    static let popular: [Product] = [
        .init(emoji: "👟", name: "러닝화", price: "₩89,000"),
        .init(emoji: "🎒", name: "백팩", price: "₩65,000"),
        .init(emoji: "⌚", name: "스마트워치", price: "₩299,000"),
        .init(emoji: "🎧", name: "이어폰", price: "₩159,000"),
    ]
}

`;
    if (L.has('news')) m += `struct Article: Identifiable {
    let id = UUID()
    let category: String
    let title: String
    let summary: String
    let timeAgo: String

    static let samples: [Article] = [
        .init(category: "기술", title: "AI가 바꾸는 개발자의 미래", summary: "인공지능 도구가 소프트웨어 개발 방식을 변화시키고 있습니다", timeAgo: "2시간 전"),
        .init(category: "비즈니스", title: "스타트업 투자 트렌드 2026", summary: "올해 주목받는 스타트업 투자 분야와 전망", timeAgo: "4시간 전"),
        .init(category: "라이프", title: "원격 근무의 새로운 패러다임", summary: "하이브리드 워크 시대의 생산성 향상 전략", timeAgo: "6시간 전"),
    ]
}

`;
    if (L.has('social')) m += `struct Post: Identifiable {
    let id = UUID()
    let username: String
    let avatar: String
    let text: String

    static let samples: [Post] = [
        .init(username: "민지", avatar: "person.circle.fill", text: "오늘 카페에서 작업 중 ☕"),
        .init(username: "수호", avatar: "person.circle.fill", text: "새 프로젝트 시작! 🚀"),
    ]
}

`;
    if (L.has('calendar')) m += `struct CalendarEvent: Identifiable {
    let id = UUID()
    let icon: String
    let title: String
    let time: String

    static let today: [CalendarEvent] = [
        .init(icon: "building.2.fill", title: "팀 미팅", time: "10:00 - 11:00"),
        .init(icon: "fork.knife", title: "점심 약속", time: "12:30 - 13:30"),
        .init(icon: "laptopcomputer", title: "코드 리뷰", time: "15:00 - 16:00"),
    ]
}

`;
    if (L.has('gallery')) m += `struct PhotoAlbum: Identifiable {
    let id = UUID()
    let icon: String
    let name: String
    let count: String

    static let albums: [PhotoAlbum] = [
        .init(icon: "heart.fill", name: "즐겨찾기", count: "42장"),
        .init(icon: "camera.fill", name: "셀카", count: "128장"),
        .init(icon: "photo.fill", name: "여행", count: "256장"),
    ]
}

`;
    if (L.has('map')) m += `struct Place: Identifiable {
    let id = UUID()
    let icon: String
    let name: String
    let distance: String

    static let nearby: [Place] = [
        .init(icon: "cup.and.saucer.fill", name: "블루보틀 커피", distance: "350m · 영업 중"),
        .init(icon: "takeoutbag.and.cup.and.straw.fill", name: "미소라멘", distance: "500m · 영업 중"),
        .init(icon: "books.vertical.fill", name: "교보문고", distance: "800m · 영업 중"),
        .init(icon: "cross.case.fill", name: "서울병원", distance: "1.2km · 영업 중"),
    ]
}

`;
    if (L.has('finance')) m += `struct Transaction: Identifiable {
    let id = UUID()
    let icon: String
    let name: String
    let detail: String
    let amount: String
    let isIncome: Bool

    static let recent: [Transaction] = [
        .init(icon: "cart.fill", name: "쿠팡", detail: "어제 · 카드", amount: "-₩35,000", isIncome: false),
        .init(icon: "banknote.fill", name: "급여", detail: "4월 1일 · 이체", amount: "+₩3,200,000", isIncome: true),
        .init(icon: "cup.and.saucer.fill", name: "스타벅스", detail: "4월 1일 · 카드", amount: "-₩5,500", isIncome: false),
    ]
}

`;
    if (L.has('podcast')) m += `struct Episode: Identifiable {
    let id = UUID()
    let title: String
    let duration: String
    let date: String

    static let episodes: [Episode] = [
        .init(title: "EP.41 메타버스의 현재", duration: "28분", date: "3일 전"),
        .init(title: "EP.40 클라우드 전쟁", duration: "35분", date: "1주 전"),
        .init(title: "EP.39 스타트업 이야기", duration: "42분", date: "2주 전"),
        .init(title: "EP.38 프로그래밍 언어 트렌드", duration: "31분", date: "3주 전"),
    ]
}

`;
    if (L.has('recipe')) m += `struct Recipe: Identifiable {
    let id = UUID()
    let emoji: String
    let name: String
    let time: String

    static let popular: [Recipe] = [
        .init(emoji: "🍝", name: "까르보나라", time: "30분"),
        .init(emoji: "🍣", name: "연어 초밥", time: "45분"),
        .init(emoji: "🥘", name: "김치찌개", time: "20분"),
        .init(emoji: "🍰", name: "티라미수", time: "60분"),
    ]
}

struct Ingredient: Identifiable {
    let id = UUID()
    let icon: String
    let name: String
    let note: String

    static let samples: [Ingredient] = [
        .init(icon: "🥚", name: "계란 3개", note: "필수"),
        .init(icon: "🧀", name: "파마산 치즈", note: "필수"),
        .init(icon: "🥓", name: "베이컨 100g", note: "선택"),
    ]
}

`;
    if (L.has('travel')) m += `struct TravelDestination: Identifiable {
    let id = UUID()
    let emoji: String
    let name: String

    static let popular: [TravelDestination] = [
        .init(emoji: "🗼", name: "파리"),
        .init(emoji: "🗽", name: "뉴욕"),
        .init(emoji: "🏯", name: "교토"),
        .init(emoji: "🏖", name: "발리"),
    ]
}

`;
    if (L.has('todo')) m += `struct TodoItem: Identifiable {
    let id = UUID()
    let title: String
    let category: String
    let time: String
    let isDone: Bool

    static let samples: [TodoItem] = [
        .init(title: "디자인 리뷰", category: "업무", time: "오전 10시", isDone: true),
        .init(title: "장보기", category: "개인", time: "오후 1시", isDone: true),
        .init(title: "운동", category: "개인", time: "오전 7시", isDone: true),
        .init(title: "API 문서 작성", category: "업무", time: "오후 2시", isDone: false),
        .init(title: "팀 미팅", category: "업무", time: "오후 3시", isDone: false),
        .init(title: "독서", category: "개인", time: "오후 8시", isDone: false),
        .init(title: "프레젠테이션 준비", category: "업무", time: "오후 5시", isDone: false),
        .init(title: "생필품 구매", category: "쇼핑", time: "저녁", isDone: false),
    ]
}

`;
    if (L.has('video')) m += `struct VideoItem: Identifiable {
    let id = UUID()
    let title: String
    let channel: String
    let views: String

    static let recommended: [VideoItem] = [
        .init(title: "Flutter vs SwiftUI 비교", channel: "테크리뷰", views: "8.5K"),
        .init(title: "iOS 18 새로운 기능 총정리", channel: "앱개발자", views: "24K"),
        .init(title: "디자인 시스템 만들기", channel: "UI랩", views: "5.2K"),
    ]
}

`;
    if (L.has('dashboard')) m += `struct DashboardStat: Identifiable {
    let id = UUID()
    let icon: String
    let label: String
    let value: String

    static let samples: [DashboardStat] = [
        .init(icon: "arrow.down.circle.fill", label: "다운로드", value: "2.4K"),
        .init(icon: "star.fill", label: "평균 별점", value: "4.8"),
        .init(icon: "person.2.fill", label: "활성 유저", value: "18K"),
        .init(icon: "chart.line.uptrend.xyaxis", label: "성장률", value: "+32%"),
        .init(icon: "dollarsign.circle.fill", label: "수익", value: "$12K"),
        .init(icon: "arrow.trianglehead.2.counterclockwise", label: "리텐션", value: "76%"),
    ]
}

`;
    return m.trimEnd();
  }

  // ── Real view implementations ──
  const viewCode = {
    appstore: (name) => `// MARK: - AppstoreView

struct AppstoreView: View {
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Hero Banner
                    ZStack(alignment: .bottomLeading) {
                        LinearGradient(
                            colors: [AppTheme.primary, AppTheme.secondary],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        )
                        .frame(height: 180)
                        .clipShape(RoundedRectangle(cornerRadius: 16))

                        VStack(alignment: .leading, spacing: 4) {
                            Text("Featured")
                                .font(.caption2).bold()
                                .padding(.horizontal, 10)
                                .padding(.vertical, 4)
                                .background(.ultraThinMaterial)
                                .clipShape(Capsule())

                            Text("주간 인기 앱")
                                .font(.title3).bold()
                            Text("이번 주 가장 많이 다운로드된 앱을 확인하세요")
                                .font(.caption)
                                .opacity(0.7)
                        }
                        .foregroundStyle(.white)
                        .padding()
                    }
                    .padding(.horizontal)

                    // App List
                    VStack(spacing: 12) {
                        ForEach(AppItem.samples) { app in
                            HStack(spacing: 12) {
                                Image(systemName: app.icon)
                                    .font(.title2)
                                    .frame(width: 48, height: 48)
                                    .background(AppTheme.cardBackground)
                                    .clipShape(RoundedRectangle(cornerRadius: 12))

                                VStack(alignment: .leading, spacing: 2) {
                                    Text(app.name)
                                        .font(.subheadline).bold()
                                    Text(app.subtitle)
                                        .font(.caption)
                                        .foregroundStyle(.secondary)
                                }

                                Spacer()

                                Button("받기") {}
                                    .font(.caption).bold()
                                    .padding(.horizontal, 16)
                                    .padding(.vertical, 6)
                                    .background(AppTheme.primary)
                                    .foregroundStyle(.white)
                                    .clipShape(Capsule())
                            }
                            .padding(14)
                            .background(.white.opacity(0.06))
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                        }
                    }
                    .padding(.horizontal)
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("${name}")
            .navigationBarTitleDisplayMode(.large)
        }
        .preferredColorScheme(.dark)
    }
}`,

    social: (name) => `// MARK: - SocialView

struct SocialView: View {
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 0) {
                    // Profile Header
                    HStack(spacing: 14) {
                        Circle()
                            .fill(AppTheme.cardBackground)
                            .frame(width: 56, height: 56)
                            .overlay(
                                Image(systemName: "person.fill")
                                    .font(.title2)
                                    .foregroundStyle(AppTheme.primary)
                            )

                        VStack(alignment: .leading, spacing: 2) {
                            Text("${name}")
                                .font(.headline).bold()
                            Text("@${name.toLowerCase().replace(/\s/g, '')}")
                                .font(.caption)
                                .foregroundStyle(.secondary)
                        }

                        Spacer()
                    }
                    .padding(.horizontal)
                    .padding(.bottom, 8)

                    // Stats
                    HStack(spacing: 24) {
                        ProfileStat(value: "1.2K", label: "게시물")
                        ProfileStat(value: "48K", label: "팔로워")
                        ProfileStat(value: "320", label: "팔로잉")
                    }
                    .padding(.horizontal)
                    .padding(.bottom, 16)

                    Divider()

                    // Stories
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 14) {
                            ForEach(["나", "민지", "수호", "하은", "준서"], id: \\.self) { name in
                                VStack(spacing: 4) {
                                    Circle()
                                        .strokeBorder(
                                            LinearGradient(
                                                colors: [AppTheme.primary, AppTheme.secondary],
                                                startPoint: .topLeading,
                                                endPoint: .bottomTrailing
                                            ),
                                            lineWidth: 2
                                        )
                                        .frame(width: 56, height: 56)
                                        .overlay(
                                            Circle()
                                                .fill(Color(.systemGray5))
                                                .padding(4)
                                        )

                                    Text(name)
                                        .font(.caption2)
                                        .foregroundStyle(.secondary)
                                }
                            }
                        }
                        .padding(.horizontal)
                        .padding(.vertical, 12)
                    }

                    // Feed Posts
                    ForEach(Post.samples) { post in
                        VStack(alignment: .leading, spacing: 8) {
                            HStack {
                                Image(systemName: post.avatar)
                                    .font(.title3)
                                Text(post.username)
                                    .font(.subheadline).bold()
                                Spacer()
                                Image(systemName: "ellipsis")
                                    .foregroundStyle(.secondary)
                            }
                            .padding(.horizontal)

                            RoundedRectangle(cornerRadius: 0)
                                .fill(
                                    LinearGradient(
                                        colors: [AppTheme.primary.opacity(0.15), AppTheme.secondary.opacity(0.15)],
                                        startPoint: .topLeading,
                                        endPoint: .bottomTrailing
                                    )
                                )
                                .frame(height: 300)

                            HStack(spacing: 16) {
                                Image(systemName: "heart")
                                Image(systemName: "bubble.right")
                                Image(systemName: "paperplane")
                                Spacer()
                                Image(systemName: "bookmark")
                            }
                            .font(.title3)
                            .padding(.horizontal)

                            Text(post.text)
                                .font(.caption)
                                .foregroundStyle(.secondary)
                                .padding(.horizontal)
                        }
                        .padding(.vertical, 8)
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("${name}")
            .navigationBarTitleDisplayMode(.inline)
        }
        .preferredColorScheme(.dark)
    }
}

struct ProfileStat: View {
    let value: String
    let label: String

    var body: some View {
        VStack(spacing: 2) {
            Text(value)
                .font(.subheadline).bold()
                .foregroundStyle(AppTheme.primary)
            Text(label)
                .font(.caption2)
                .foregroundStyle(.secondary)
        }
    }
}`,

    music: (name) => `// MARK: - MusicView

struct MusicView: View {
    @State private var progress: Double = 0.4

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 0) {
                    // Album Art
                    RoundedRectangle(cornerRadius: 20)
                        .fill(
                            LinearGradient(
                                colors: [AppTheme.primary, AppTheme.secondary],
                                startPoint: .topLeading,
                                endPoint: .bottomTrailing
                            )
                        )
                        .frame(width: 240, height: 240)
                        .overlay(
                            Image(systemName: "music.note")
                                .font(.system(size: 64))
                                .foregroundStyle(.white.opacity(0.6))
                        )
                        .shadow(color: AppTheme.primary.opacity(0.3), radius: 20, y: 10)
                        .padding(.top, 20)

                    // Song Info
                    Text("Now Playing")
                        .font(.title2).bold()
                        .padding(.top, 20)
                    Text("Artist Name")
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                        .padding(.top, 2)

                    // Progress Bar
                    VStack(spacing: 4) {
                        ProgressView(value: progress)
                            .tint(AppTheme.primary)
                        HStack {
                            Text("1:24")
                            Spacer()
                            Text("3:42")
                        }
                        .font(.caption2)
                        .foregroundStyle(.tertiary)
                    }
                    .padding(.horizontal, 30)
                    .padding(.top, 20)

                    // Controls
                    HStack(spacing: 40) {
                        Button { } label: {
                            Image(systemName: "backward.fill")
                                .font(.title2)
                        }
                        Button { } label: {
                            Image(systemName: "play.circle.fill")
                                .font(.system(size: 56))
                                .foregroundStyle(AppTheme.primary)
                        }
                        Button { } label: {
                            Image(systemName: "forward.fill")
                                .font(.title2)
                        }
                    }
                    .foregroundStyle(.white)
                    .padding(.vertical, 16)

                    // Playlist
                    VStack(alignment: .leading, spacing: 0) {
                        Text("다음 트랙")
                            .font(.headline).bold()
                            .padding(.horizontal)
                            .padding(.bottom, 8)

                        ForEach(Array(Track.playlist.enumerated()), id: \\.element.id) { idx, track in
                            HStack(spacing: 12) {
                                Text("\\(idx + 2)")
                                    .font(.caption)
                                    .foregroundStyle(.secondary)
                                    .frame(width: 20, alignment: .trailing)

                                VStack(alignment: .leading, spacing: 2) {
                                    Text(track.title)
                                        .font(.subheadline).bold()
                                    Text(track.artist)
                                        .font(.caption)
                                        .foregroundStyle(.secondary)
                                }

                                Spacer()

                                Text(track.duration)
                                    .font(.caption)
                                    .foregroundStyle(.tertiary)
                            }
                            .padding(.horizontal)
                            .padding(.vertical, 8)
                        }
                    }
                    .padding(.top, 8)
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("${name}")
            .navigationBarTitleDisplayMode(.inline)
        }
        .preferredColorScheme(.dark)
    }
}`,

    weather: (name) => `// MARK: - WeatherView

struct WeatherView: View {
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Current Weather
                    VStack(spacing: 4) {
                        Image(systemName: "sun.max.fill")
                            .font(.system(size: 64))
                            .foregroundStyle(.yellow)
                            .padding(.top, 20)

                        Text("24°")
                            .font(.system(size: 64, weight: .bold))
                            .foregroundStyle(AppTheme.primary)

                        Text("맑음")
                            .font(.title3)
                            .foregroundStyle(.secondary)

                        HStack(spacing: 4) {
                            Image(systemName: "location.fill")
                                .font(.caption)
                            Text("서울특별시")
                        }
                        .font(.caption)
                        .foregroundStyle(.tertiary)
                        .padding(.top, 2)
                    }

                    // Details
                    HStack {
                        WeatherDetail(value: "62%", label: "습도", icon: "humidity.fill")
                        WeatherDetail(value: "3.2m/s", label: "바람", icon: "wind")
                        WeatherDetail(value: "6", label: "UV", icon: "sun.max.fill")
                    }
                    .padding()
                    .background(.white.opacity(0.06))
                    .clipShape(RoundedRectangle(cornerRadius: 14))
                    .padding(.horizontal)

                    // Hourly Forecast
                    VStack(alignment: .leading) {
                        Text("시간별 예보")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        ScrollView(.horizontal, showsIndicators: false) {
                            HStack(spacing: 12) {
                                ForEach(HourlyForecast.samples) { h in
                                    VStack(spacing: 8) {
                                        Text(h.time)
                                            .font(.caption2)
                                            .foregroundStyle(.secondary)
                                        Image(systemName: h.icon)
                                            .font(.title3)
                                            .symbolRenderingMode(.multicolor)
                                        Text(h.temp)
                                            .font(.subheadline).bold()
                                    }
                                    .padding(.vertical, 12)
                                    .padding(.horizontal, 14)
                                    .background(.white.opacity(0.04))
                                    .clipShape(RoundedRectangle(cornerRadius: 12))
                                }
                            }
                            .padding(.horizontal)
                        }
                    }

                    // Daily Forecast
                    VStack(alignment: .leading, spacing: 8) {
                        Text("주간 예보")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        ForEach(DailyForecast.samples) { day in
                            HStack {
                                Text(day.day)
                                    .font(.subheadline)
                                    .frame(width: 60, alignment: .leading)

                                Image(systemName: day.icon)
                                    .symbolRenderingMode(.multicolor)
                                    .frame(width: 30)

                                Spacer()

                                Text(day.low)
                                    .font(.subheadline)
                                    .foregroundStyle(.secondary)

                                Capsule()
                                    .fill(
                                        LinearGradient(
                                            colors: [AppTheme.primary.opacity(0.3), AppTheme.primary],
                                            startPoint: .leading,
                                            endPoint: .trailing
                                        )
                                    )
                                    .frame(width: 80, height: 4)

                                Text(day.high)
                                    .font(.subheadline).bold()
                            }
                            .padding(.horizontal)
                            .padding(.vertical, 6)
                        }
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("${name}")
            .navigationBarTitleDisplayMode(.inline)
        }
        .preferredColorScheme(.dark)
    }
}

struct WeatherDetail: View {
    let value: String
    let label: String
    let icon: String

    var body: some View {
        VStack(spacing: 4) {
            Image(systemName: icon)
                .foregroundStyle(AppTheme.primary)
            Text(value)
                .font(.subheadline).bold()
            Text(label)
                .font(.caption2)
                .foregroundStyle(.secondary)
        }
        .frame(maxWidth: .infinity)
    }
}`,

    fitness: (name) => `// MARK: - FitnessView

struct FitnessView: View {
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Activity Rings
                    HStack(spacing: 20) {
                        ActivityRing(value: 0.8, color: AppTheme.primary, label: "칼로리", amount: "680")
                        ActivityRing(value: 0.65, color: .red, label: "운동", amount: "32분")
                        ActivityRing(value: 0.9, color: .yellow, label: "서기", amount: "8시간")
                    }
                    .padding(.top, 10)

                    // Today's Workouts
                    VStack(alignment: .leading, spacing: 12) {
                        Text("오늘의 운동")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        ForEach(Workout.today) { workout in
                            HStack(spacing: 12) {
                                Image(systemName: workout.icon)
                                    .font(.title2)
                                    .frame(width: 48, height: 48)
                                    .background(AppTheme.cardBackground)
                                    .clipShape(RoundedRectangle(cornerRadius: 12))

                                VStack(alignment: .leading, spacing: 2) {
                                    Text(workout.name)
                                        .font(.subheadline).bold()
                                    Text(workout.detail)
                                        .font(.caption)
                                        .foregroundStyle(.secondary)
                                }

                                Spacer()

                                Text(workout.calories)
                                    .font(.caption).bold()
                                    .foregroundStyle(AppTheme.primary)
                            }
                            .padding(14)
                            .background(.white.opacity(0.06))
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                            .padding(.horizontal)
                        }
                    }

                    // Weekly Stats
                    VStack(alignment: .leading, spacing: 12) {
                        Text("주간 통계")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 10) {
                            StatCard(icon: "flame.fill", label: "칼로리", value: "4,200")
                            StatCard(icon: "figure.walk", label: "걸음 수", value: "52K")
                            StatCard(icon: "timer", label: "운동 시간", value: "5.2h")
                            StatCard(icon: "trophy.fill", label: "달성률", value: "87%")
                        }
                        .padding(.horizontal)
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("${name}")
            .navigationBarTitleDisplayMode(.large)
        }
        .preferredColorScheme(.dark)
    }
}

struct ActivityRing: View {
    let value: Double
    let color: Color
    let label: String
    let amount: String

    var body: some View {
        ZStack {
            Circle()
                .stroke(color.opacity(0.2), lineWidth: 10)
            Circle()
                .trim(from: 0, to: value)
                .stroke(color, style: StrokeStyle(lineWidth: 10, lineCap: .round))
                .rotationEffect(.degrees(-90))
            VStack(spacing: 0) {
                Text(amount)
                    .font(.caption).bold()
                Text(label)
                    .font(.caption2)
                    .foregroundStyle(.secondary)
            }
        }
        .frame(width: 90, height: 90)
    }
}

struct StatCard: View {
    let icon: String
    let label: String
    let value: String

    var body: some View {
        VStack(spacing: 6) {
            Image(systemName: icon)
                .font(.title2)
            Text(label)
                .font(.caption).bold()
            Text(value)
                .font(.title3).bold()
                .foregroundStyle(AppTheme.primary)
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 16)
        .background(AppTheme.cardBackground)
        .clipShape(RoundedRectangle(cornerRadius: 12))
    }
}`,

    chat: (name) => `// MARK: - ChatView

struct ChatView: View {
    @State private var searchText = ""

    var body: some View {
        NavigationStack {
            List {
                ForEach(ChatItem.samples) { chat in
                    HStack(spacing: 12) {
                        Image(systemName: chat.avatar)
                            .font(.title)
                            .frame(width: 48, height: 48)
                            .background(AppTheme.cardBackground)
                            .clipShape(Circle())

                        VStack(alignment: .leading, spacing: 2) {
                            Text(chat.name)
                                .font(.subheadline).bold()
                            Text(chat.lastMessage)
                                .font(.caption)
                                .foregroundStyle(.secondary)
                                .lineLimit(1)
                        }

                        Spacer()

                        VStack(alignment: .trailing, spacing: 4) {
                            Text(chat.time)
                                .font(.caption2)
                                .foregroundStyle(.tertiary)
                            if chat.unread > 0 {
                                Text("\\(chat.unread)")
                                    .font(.caption2).bold()
                                    .foregroundStyle(.white)
                                    .frame(width: 20, height: 20)
                                    .background(AppTheme.primary)
                                    .clipShape(Circle())
                            }
                        }
                    }
                    .listRowBackground(Color.clear)
                }
            }
            .listStyle(.plain)
            .navigationTitle("${name}")
            .searchable(text: $searchText, prompt: "대화 검색")
        }
        .preferredColorScheme(.dark)
    }
}`,

    shop: (name) => `// MARK: - ShopView

struct ShopView: View {
    @State private var searchText = ""

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Promo Banner
                    VStack(spacing: 4) {
                        Text("🎉 SPRING SALE")
                            .font(.headline).bold()
                        Text("최대 50% 할인")
                            .font(.caption)
                            .foregroundStyle(.white.opacity(0.7))
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 20)
                    .background(
                        LinearGradient(
                            colors: [AppTheme.primary, AppTheme.secondary],
                            startPoint: .leading,
                            endPoint: .trailing
                        )
                    )
                    .clipShape(RoundedRectangle(cornerRadius: 16))
                    .padding(.horizontal)

                    // Products
                    VStack(alignment: .leading, spacing: 12) {
                        Text("인기 상품")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                            ForEach(Product.popular) { product in
                                VStack(spacing: 0) {
                                    Text(product.emoji)
                                        .font(.system(size: 40))
                                        .frame(maxWidth: .infinity)
                                        .frame(height: 100)
                                        .background(AppTheme.cardBackground)

                                    VStack(alignment: .leading, spacing: 4) {
                                        Text(product.name)
                                            .font(.caption).bold()
                                        Text(product.price)
                                            .font(.subheadline).bold()
                                            .foregroundStyle(AppTheme.primary)
                                    }
                                    .frame(maxWidth: .infinity, alignment: .leading)
                                    .padding(10)
                                }
                                .background(.white.opacity(0.04))
                                .clipShape(RoundedRectangle(cornerRadius: 14))
                            }
                        }
                        .padding(.horizontal)
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("${name}")
            .searchable(text: $searchText, prompt: "상품 검색")
        }
        .preferredColorScheme(.dark)
    }
}`,

    news: (name) => `// MARK: - NewsView

struct NewsView: View {
    @State private var selectedCategory = "전체"
    let categories = ["전체", "기술", "비즈니스", "라이프", "문화"]

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Category Filter
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 8) {
                            ForEach(categories, id: \\.self) { cat in
                                Button {
                                    selectedCategory = cat
                                } label: {
                                    Text(cat)
                                        .font(.caption).bold()
                                        .padding(.horizontal, 16)
                                        .padding(.vertical, 8)
                                        .background(
                                            selectedCategory == cat
                                                ? AppTheme.primary
                                                : .white.opacity(0.08)
                                        )
                                        .foregroundStyle(
                                            selectedCategory == cat
                                                ? .white
                                                : .secondary
                                        )
                                        .clipShape(Capsule())
                                }
                            }
                        }
                        .padding(.horizontal)
                    }

                    // Articles
                    ForEach(Article.samples) { article in
                        HStack(spacing: 12) {
                            RoundedRectangle(cornerRadius: 10)
                                .fill(AppTheme.cardBackground)
                                .frame(width: 88, height: 88)
                                .overlay(
                                    Image(systemName: "newspaper.fill")
                                        .font(.title2)
                                        .foregroundStyle(AppTheme.primary)
                                )

                            VStack(alignment: .leading, spacing: 4) {
                                Text(article.category)
                                    .font(.caption2).bold()
                                    .foregroundStyle(AppTheme.primary)

                                Text(article.title)
                                    .font(.subheadline).bold()
                                    .lineLimit(2)

                                Text(article.summary)
                                    .font(.caption)
                                    .foregroundStyle(.secondary)
                                    .lineLimit(2)

                                Text(article.timeAgo)
                                    .font(.caption2)
                                    .foregroundStyle(.tertiary)
                            }
                        }
                        .padding(12)
                        .background(.white.opacity(0.04))
                        .clipShape(RoundedRectangle(cornerRadius: 14))
                        .padding(.horizontal)
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("${name}")
            .navigationBarTitleDisplayMode(.large)
        }
        .preferredColorScheme(.dark)
    }
}`,

    settings: (name) => `// MARK: - SettingsView

struct SettingsView: View {
    var body: some View {
        NavigationStack {
            List {
                Section {
                    SettingsRow(icon: "person.fill", color: .blue, title: "Apple ID", value: "user@icloud.com")
                }

                Section {
                    SettingsRow(icon: "wifi", color: .blue, title: "Wi-Fi", value: "연결됨")
                    SettingsRow(icon: "antenna.radiowaves.left.and.right", color: .blue, title: "Bluetooth", value: "켜짐")
                    SettingsRow(icon: "cellularbars", color: .green, title: "셀룰러", value: nil)
                }

                Section {
                    SettingsRow(icon: "bell.badge.fill", color: AppTheme.primary, title: "알림", value: nil)
                    SettingsRow(icon: "speaker.wave.2.fill", color: .pink, title: "사운드 및 햅틱", value: nil)
                    SettingsRow(icon: "moon.fill", color: .indigo, title: "집중 모드", value: nil)
                    SettingsRow(icon: "hourglass", color: AppTheme.primary, title: "스크린 타임", value: nil)
                }

                Section {
                    SettingsRow(icon: "gear", color: .gray, title: "일반", value: nil)
                    SettingsRow(icon: "sun.max.fill", color: .blue, title: "디스플레이 및 밝기", value: nil)
                    SettingsRow(icon: "hand.raised.fill", color: .green, title: "개인 정보 보호 및 보안", value: nil)
                }
            }
            .navigationTitle("설정")
            .navigationBarTitleDisplayMode(.large)
        }
        .preferredColorScheme(.dark)
    }
}

struct SettingsRow: View {
    let icon: String
    let color: Color
    let title: String
    let value: String?

    var body: some View {
        HStack(spacing: 12) {
            Image(systemName: icon)
                .font(.footnote).bold()
                .foregroundStyle(.white)
                .frame(width: 28, height: 28)
                .background(color)
                .clipShape(RoundedRectangle(cornerRadius: 6))

            Text(title)

            Spacer()

            if let value {
                Text(value)
                    .foregroundStyle(.secondary)
            }

            Image(systemName: "chevron.right")
                .font(.caption)
                .foregroundStyle(.tertiary)
        }
    }
}`,

    calendar: (name) => `// MARK: - CalendarView

struct CalendarView: View {
    @State private var selectedDate = Date()

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Calendar Grid
                    LazyVGrid(columns: Array(repeating: GridItem(.flexible()), count: 7), spacing: 8) {
                        ForEach(["일","월","화","수","목","금","토"], id: \\.self) { day in
                            Text(day)
                                .font(.caption2).bold()
                                .foregroundStyle(.secondary)
                        }
                        ForEach(1...30, id: \\.self) { day in
                            Text("\\(day)")
                                .font(.caption)
                                .frame(width: 32, height: 32)
                                .background(day == 8 ? AppTheme.primary : .clear)
                                .foregroundStyle(day == 8 ? .white : .primary)
                                .clipShape(Circle())
                        }
                    }
                    .padding(.horizontal)

                    // Events
                    VStack(alignment: .leading, spacing: 12) {
                        Text("오늘의 일정")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        ForEach(CalendarEvent.today) { event in
                            HStack(spacing: 12) {
                                Image(systemName: event.icon)
                                    .frame(width: 40, height: 40)
                                    .background(AppTheme.cardBackground)
                                    .clipShape(RoundedRectangle(cornerRadius: 10))

                                VStack(alignment: .leading, spacing: 2) {
                                    Text(event.title)
                                        .font(.subheadline).bold()
                                    Text(event.time)
                                        .font(.caption)
                                        .foregroundStyle(.secondary)
                                }
                                Spacer()
                            }
                            .padding(12)
                            .background(.white.opacity(0.06))
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                            .padding(.horizontal)
                        }
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("4월 2026")
            .navigationBarTitleDisplayMode(.large)
        }
        .preferredColorScheme(.dark)
    }
}`,

    gallery: (name) => `// MARK: - GalleryView

struct GalleryView: View {
    let columns = Array(repeating: GridItem(.flexible(), spacing: 2), count: 3)

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Photo Grid
                    LazyVGrid(columns: columns, spacing: 2) {
                        ForEach(0..<9, id: \\.self) { index in
                            Rectangle()
                                .fill(AppTheme.cardBackground)
                                .aspectRatio(1, contentMode: .fill)
                                .overlay(
                                    Image(systemName: "photo.fill")
                                        .foregroundStyle(AppTheme.primary.opacity(0.5))
                                )
                        }
                    }

                    // Albums
                    VStack(alignment: .leading, spacing: 12) {
                        Text("앨범")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        ForEach(PhotoAlbum.albums) { album in
                            HStack(spacing: 12) {
                                Image(systemName: album.icon)
                                    .frame(width: 40, height: 40)
                                    .background(AppTheme.cardBackground)
                                    .clipShape(RoundedRectangle(cornerRadius: 10))

                                VStack(alignment: .leading, spacing: 2) {
                                    Text(album.name)
                                        .font(.subheadline).bold()
                                    Text(album.count)
                                        .font(.caption)
                                        .foregroundStyle(.secondary)
                                }
                                Spacer()
                            }
                            .padding(12)
                            .background(.white.opacity(0.06))
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                            .padding(.horizontal)
                        }
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("갤러리")
            .navigationBarTitleDisplayMode(.large)
        }
        .preferredColorScheme(.dark)
    }
}`,

    map: (name) => `// MARK: - MapView

struct MapView: View {
    @State private var searchText = ""

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Map Placeholder
                    RoundedRectangle(cornerRadius: 16)
                        .fill(AppTheme.cardBackground)
                        .frame(height: 200)
                        .overlay(
                            Image(systemName: "map.fill")
                                .font(.system(size: 48))
                                .foregroundStyle(AppTheme.primary.opacity(0.5))
                        )
                        .padding(.horizontal)

                    // Nearby Places
                    VStack(alignment: .leading, spacing: 12) {
                        Text("근처 장소")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        ForEach(Place.nearby) { place in
                            HStack(spacing: 12) {
                                Image(systemName: place.icon)
                                    .frame(width: 40, height: 40)
                                    .background(AppTheme.cardBackground)
                                    .clipShape(RoundedRectangle(cornerRadius: 10))

                                VStack(alignment: .leading, spacing: 2) {
                                    Text(place.name)
                                        .font(.subheadline).bold()
                                    Text(place.distance)
                                        .font(.caption)
                                        .foregroundStyle(.secondary)
                                }
                                Spacer()
                            }
                            .padding(12)
                            .background(.white.opacity(0.06))
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                            .padding(.horizontal)
                        }
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("주변 탐색")
            .searchable(text: $searchText, prompt: "장소 검색")
        }
        .preferredColorScheme(.dark)
    }
}`,

    finance: (name) => `// MARK: - FinanceView

struct FinanceView: View {
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Balance Card
                    VStack(alignment: .leading, spacing: 8) {
                        Text("총 잔액")
                            .font(.caption)
                            .foregroundStyle(.white.opacity(0.7))
                        Text("₩2,450,000")
                            .font(.system(size: 32, weight: .bold))
                        Text("이번 달 +₩320,000")
                            .font(.caption)
                            .foregroundStyle(.white.opacity(0.6))
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .padding(20)
                    .background(
                        LinearGradient(
                            colors: [AppTheme.primary, AppTheme.secondary],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        )
                    )
                    .clipShape(RoundedRectangle(cornerRadius: 20))
                    .padding(.horizontal)

                    // Quick Actions
                    LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible()), GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                        QuickAction(icon: "arrow.up.right", label: "송금")
                        QuickAction(icon: "creditcard.fill", label: "결제")
                        QuickAction(icon: "chart.bar.fill", label: "투자")
                        QuickAction(icon: "building.columns.fill", label: "적금")
                    }
                    .padding(.horizontal)

                    // Transactions
                    VStack(alignment: .leading, spacing: 12) {
                        Text("최근 거래")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        ForEach(Transaction.recent) { tx in
                            HStack(spacing: 12) {
                                Image(systemName: tx.icon)
                                    .frame(width: 40, height: 40)
                                    .background(AppTheme.cardBackground)
                                    .clipShape(RoundedRectangle(cornerRadius: 10))

                                VStack(alignment: .leading, spacing: 2) {
                                    Text(tx.name).font(.subheadline).bold()
                                    Text(tx.detail).font(.caption).foregroundStyle(.secondary)
                                }

                                Spacer()

                                Text(tx.amount)
                                    .font(.subheadline).bold()
                                    .foregroundStyle(tx.isIncome ? .green : AppTheme.primary)
                            }
                            .padding(12)
                            .background(.white.opacity(0.06))
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                            .padding(.horizontal)
                        }
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("${name}")
            .navigationBarTitleDisplayMode(.large)
        }
        .preferredColorScheme(.dark)
    }
}

struct QuickAction: View {
    let icon: String
    let label: String

    var body: some View {
        VStack(spacing: 6) {
            Image(systemName: icon)
                .font(.title3)
            Text(label)
                .font(.caption2).bold()
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 14)
        .background(AppTheme.cardBackground)
        .clipShape(RoundedRectangle(cornerRadius: 12))
    }
}`,

    podcast: (name) => `// MARK: - PodcastView

struct PodcastView: View {
    @State private var progress: Double = 0.6

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Now Playing
                    HStack(spacing: 14) {
                        RoundedRectangle(cornerRadius: 14)
                            .fill(
                                LinearGradient(
                                    colors: [AppTheme.primary, AppTheme.secondary],
                                    startPoint: .topLeading,
                                    endPoint: .bottomTrailing
                                )
                            )
                            .frame(width: 100, height: 100)
                            .overlay(
                                Image(systemName: "mic.fill")
                                    .font(.system(size: 36))
                                    .foregroundStyle(.white.opacity(0.7))
                            )

                        VStack(alignment: .leading, spacing: 6) {
                            Text("테크 토크쇼")
                                .font(.headline).bold()
                            Text("EP.42 · AI의 미래")
                                .font(.caption)
                                .foregroundStyle(.secondary)

                            ProgressView(value: progress)
                                .tint(AppTheme.primary)
                            HStack {
                                Text("18:24").font(.caption2).foregroundStyle(.tertiary)
                                Spacer()
                                Text("32:10").font(.caption2).foregroundStyle(.tertiary)
                            }
                        }
                    }
                    .padding(.horizontal)

                    // Episode List
                    VStack(alignment: .leading, spacing: 12) {
                        Text("에피소드 목록")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        ForEach(Episode.episodes) { ep in
                            HStack(spacing: 12) {
                                Image(systemName: "headphones")
                                    .frame(width: 40, height: 40)
                                    .background(AppTheme.cardBackground)
                                    .clipShape(RoundedRectangle(cornerRadius: 10))

                                VStack(alignment: .leading, spacing: 2) {
                                    Text(ep.title).font(.subheadline).bold()
                                    Text("\\(ep.duration) · \\(ep.date)")
                                        .font(.caption).foregroundStyle(.secondary)
                                }
                                Spacer()
                            }
                            .padding(12)
                            .background(.white.opacity(0.06))
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                            .padding(.horizontal)
                        }
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("팟캐스트")
            .navigationBarTitleDisplayMode(.large)
        }
        .preferredColorScheme(.dark)
    }
}`,

    recipe: (name) => `// MARK: - RecipeView

struct RecipeView: View {
    @State private var selectedCategory = "전체"
    let categories = ["전체", "한식", "양식", "일식", "디저트"]

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Categories
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 8) {
                            ForEach(categories, id: \\.self) { cat in
                                Button {
                                    selectedCategory = cat
                                } label: {
                                    Text(cat)
                                        .font(.caption).bold()
                                        .padding(.horizontal, 16)
                                        .padding(.vertical, 8)
                                        .background(selectedCategory == cat ? AppTheme.primary : .white.opacity(0.08))
                                        .foregroundStyle(selectedCategory == cat ? .white : .secondary)
                                        .clipShape(Capsule())
                                }
                            }
                        }
                        .padding(.horizontal)
                    }

                    // Recipe Grid
                    LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                        ForEach(Recipe.popular) { recipe in
                            VStack(spacing: 0) {
                                Text(recipe.emoji)
                                    .font(.system(size: 40))
                                    .frame(maxWidth: .infinity)
                                    .frame(height: 100)
                                    .background(AppTheme.cardBackground)

                                VStack(alignment: .leading, spacing: 4) {
                                    Text(recipe.name).font(.caption).bold()
                                    Label(recipe.time, systemImage: "timer")
                                        .font(.caption2)
                                        .foregroundStyle(AppTheme.primary)
                                }
                                .frame(maxWidth: .infinity, alignment: .leading)
                                .padding(10)
                            }
                            .background(.white.opacity(0.04))
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                        }
                    }
                    .padding(.horizontal)

                    // Ingredients
                    VStack(alignment: .leading, spacing: 12) {
                        Text("재료 체크")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        ForEach(Ingredient.samples) { item in
                            HStack(spacing: 12) {
                                Text(item.icon).font(.title2)
                                VStack(alignment: .leading, spacing: 2) {
                                    Text(item.name).font(.subheadline).bold()
                                    Text(item.note).font(.caption).foregroundStyle(.secondary)
                                }
                                Spacer()
                            }
                            .padding(12)
                            .background(.white.opacity(0.06))
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                            .padding(.horizontal)
                        }
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("레시피")
            .navigationBarTitleDisplayMode(.large)
        }
        .preferredColorScheme(.dark)
    }
}`,

    travel: (name) => `// MARK: - TravelView

struct TravelView: View {
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Upcoming Trip
                    VStack(alignment: .leading, spacing: 8) {
                        Text("D-12")
                            .font(.caption2).bold()
                            .padding(.horizontal, 10)
                            .padding(.vertical, 4)
                            .background(.ultraThinMaterial)
                            .clipShape(Capsule())

                        Text("🇯🇵 도쿄 여행")
                            .font(.title3).bold()
                        Text("4월 20일 - 4월 24일 · 4박 5일")
                            .font(.caption)
                            .foregroundStyle(.white.opacity(0.7))
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .padding(20)
                    .background(
                        LinearGradient(
                            colors: [AppTheme.primary, AppTheme.secondary],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        )
                    )
                    .foregroundStyle(.white)
                    .clipShape(RoundedRectangle(cornerRadius: 20))
                    .padding(.horizontal)

                    // Popular Destinations
                    VStack(alignment: .leading, spacing: 12) {
                        Text("인기 여행지")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        ScrollView(.horizontal, showsIndicators: false) {
                            HStack(spacing: 12) {
                                ForEach(TravelDestination.popular) { dest in
                                    VStack(spacing: 6) {
                                        Text(dest.emoji)
                                            .font(.system(size: 32))
                                        Text(dest.name)
                                            .font(.caption).bold()
                                    }
                                    .frame(width: 80)
                                    .padding(.vertical, 14)
                                    .background(AppTheme.cardBackground)
                                    .clipShape(RoundedRectangle(cornerRadius: 14))
                                }
                            }
                            .padding(.horizontal)
                        }
                    }

                    // Checklist
                    VStack(alignment: .leading, spacing: 12) {
                        Text("여행 체크리스트")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        ForEach(["✈️ 항공권 예약 — 완료", "🏨 호텔 예약 — 완료", "🎒 짐 싸기 — 진행 중"], id: \\.self) { item in
                            let parts = item.split(separator: "—").map { String($0).trimmingCharacters(in: .whitespaces) }
                            HStack {
                                Text(parts[0]).font(.subheadline).bold()
                                Spacer()
                                Text(parts.count > 1 ? parts[1] : "")
                                    .font(.caption)
                                    .foregroundStyle(.secondary)
                            }
                            .padding(14)
                            .background(.white.opacity(0.06))
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                            .padding(.horizontal)
                        }
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("여행")
            .navigationBarTitleDisplayMode(.large)
        }
        .preferredColorScheme(.dark)
    }
}`,

    todo: (name) => `// MARK: - TodoView

struct TodoView: View {
    @State private var selectedCategory = "전체"
    let categories = ["전체", "업무", "개인", "쇼핑"]

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Progress
                    VStack(alignment: .leading, spacing: 6) {
                        Text("오늘 8개 중 3개 완료")
                            .font(.caption)
                            .foregroundStyle(.secondary)
                        ProgressView(value: 3, total: 8)
                            .tint(AppTheme.primary)
                    }
                    .padding(.horizontal)

                    // Categories
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 8) {
                            ForEach(categories, id: \\.self) { cat in
                                Button {
                                    selectedCategory = cat
                                } label: {
                                    Text(cat)
                                        .font(.caption).bold()
                                        .padding(.horizontal, 16)
                                        .padding(.vertical, 8)
                                        .background(selectedCategory == cat ? AppTheme.primary : .white.opacity(0.08))
                                        .foregroundStyle(selectedCategory == cat ? .white : .secondary)
                                        .clipShape(Capsule())
                                }
                            }
                        }
                        .padding(.horizontal)
                    }

                    // Todo Items
                    ForEach(TodoItem.samples) { item in
                        HStack(spacing: 12) {
                            Image(systemName: item.isDone ? "checkmark.circle.fill" : "circle")
                                .foregroundStyle(item.isDone ? AppTheme.primary : .secondary)
                                .font(.title3)

                            VStack(alignment: .leading, spacing: 2) {
                                Text(item.title)
                                    .font(.subheadline).bold()
                                    .strikethrough(item.isDone)
                                    .foregroundStyle(item.isDone ? .secondary : .primary)
                                Text("\\(item.category) · \\(item.time)")
                                    .font(.caption)
                                    .foregroundStyle(.secondary)
                            }
                            Spacer()
                        }
                        .padding(14)
                        .background(.white.opacity(0.06))
                        .clipShape(RoundedRectangle(cornerRadius: 14))
                        .padding(.horizontal)
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("할 일")
            .navigationBarTitleDisplayMode(.large)
        }
        .preferredColorScheme(.dark)
    }
}`,

    video: (name) => `// MARK: - VideoView

struct VideoView: View {
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Featured Video
                    VStack(alignment: .leading, spacing: 0) {
                        ZStack {
                            RoundedRectangle(cornerRadius: 14)
                                .fill(
                                    LinearGradient(
                                        colors: [AppTheme.primary.opacity(0.15), AppTheme.secondary.opacity(0.15)],
                                        startPoint: .topLeading,
                                        endPoint: .bottomTrailing
                                    )
                                )
                                .frame(height: 200)

                            Image(systemName: "play.circle.fill")
                                .font(.system(size: 48))
                                .foregroundStyle(.white.opacity(0.9))
                        }

                        VStack(alignment: .leading, spacing: 4) {
                            Text("SwiftUI 완벽 가이드 #12")
                                .font(.subheadline).bold()
                            Text("코딩채널 · 조회수 12K · 3일 전")
                                .font(.caption)
                                .foregroundStyle(.secondary)
                        }
                        .padding(.vertical, 8)
                    }
                    .padding(.horizontal)

                    // Recommended
                    VStack(alignment: .leading, spacing: 12) {
                        Text("추천 영상")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        ForEach(VideoItem.recommended) { video in
                            HStack(spacing: 12) {
                                RoundedRectangle(cornerRadius: 8)
                                    .fill(AppTheme.cardBackground)
                                    .frame(width: 120, height: 68)
                                    .overlay(
                                        Image(systemName: "play.fill")
                                            .foregroundStyle(AppTheme.primary)
                                    )

                                VStack(alignment: .leading, spacing: 4) {
                                    Text(video.title)
                                        .font(.caption).bold()
                                        .lineLimit(2)
                                    Text("\\(video.channel) · \\(video.views)회")
                                        .font(.caption2)
                                        .foregroundStyle(.secondary)
                                }
                                Spacer()
                            }
                            .padding(.horizontal)
                        }
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("비디오")
            .navigationBarTitleDisplayMode(.large)
        }
        .preferredColorScheme(.dark)
    }
}`,

    profile: (name) => `// MARK: - ProfileView

struct ProfileView: View {
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Avatar & Name
                    VStack(spacing: 8) {
                        Circle()
                            .fill(
                                LinearGradient(
                                    colors: [AppTheme.primary, AppTheme.secondary],
                                    startPoint: .topLeading,
                                    endPoint: .bottomTrailing
                                )
                            )
                            .frame(width: 80, height: 80)
                            .overlay(
                                Image(systemName: "person.fill")
                                    .font(.title)
                                    .foregroundStyle(.white)
                            )

                        Text("${name}")
                            .font(.title3).bold()
                        Text("@${name.toLowerCase().replace(/\s/g, '')}")
                            .font(.caption)
                            .foregroundStyle(.secondary)
                    }
                    .padding(.top, 10)

                    // Stats
                    HStack(spacing: 24) {
                        ProfileStat2(value: "128", label: "게시물")
                        ProfileStat2(value: "2.4K", label: "팔로워")
                        ProfileStat2(value: "180", label: "팔로잉")
                    }

                    // Menu
                    List {
                        Section {
                            Label("내 게시물", systemImage: "square.and.pencil")
                            Label("좋아요", systemImage: "heart.fill")
                            Label("저장한 항목", systemImage: "bookmark.fill")
                            Label("활동 기록", systemImage: "chart.bar.fill")
                        }

                        Section {
                            Label("설정", systemImage: "gearshape.fill")
                            Label("도움말", systemImage: "questionmark.circle.fill")
                            Label("로그아웃", systemImage: "rectangle.portrait.and.arrow.right")
                                .foregroundStyle(.red)
                        }
                    }
                    .listStyle(.insetGrouped)
                    .frame(height: 400)
                    .scrollDisabled(true)
                }
            }
            .navigationTitle("프로필")
            .navigationBarTitleDisplayMode(.inline)
        }
        .preferredColorScheme(.dark)
    }
}

struct ProfileStat2: View {
    let value: String
    let label: String

    var body: some View {
        VStack(spacing: 2) {
            Text(value)
                .font(.subheadline).bold()
                .foregroundStyle(AppTheme.primary)
            Text(label)
                .font(.caption2)
                .foregroundStyle(.secondary)
        }
    }
}`,

    dashboard: (name) => `// MARK: - DashboardView

struct DashboardView: View {
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Stats Grid
                    LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                        ForEach(DashboardStat.samples) { stat in
                            VStack(spacing: 8) {
                                Image(systemName: stat.icon)
                                    .font(.title2)
                                    .foregroundStyle(AppTheme.secondary)
                                Text(stat.label)
                                    .font(.caption)
                                    .foregroundStyle(.secondary)
                                Text(stat.value)
                                    .font(.title2).bold()
                                    .foregroundStyle(AppTheme.primary)
                            }
                            .frame(maxWidth: .infinity)
                            .padding(.vertical, 20)
                            .background(AppTheme.cardBackground)
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                        }
                    }
                    .padding(.horizontal)

                    // Recent Activity
                    VStack(alignment: .leading, spacing: 12) {
                        Text("최근 활동")
                            .font(.headline).bold()
                            .padding(.horizontal)

                        ForEach(["Top Charts — 실시간 인기 순위", "Trending — 급상승 항목", "Analytics — 상세 분석 보기"], id: \\.self) { item in
                            let parts = item.split(separator: "—").map { String($0).trimmingCharacters(in: .whitespaces) }
                            HStack(spacing: 12) {
                                Image(systemName: "chart.bar.fill")
                                    .frame(width: 40, height: 40)
                                    .background(AppTheme.cardBackground)
                                    .clipShape(RoundedRectangle(cornerRadius: 10))

                                VStack(alignment: .leading, spacing: 2) {
                                    Text(parts[0])
                                        .font(.subheadline).bold()
                                    Text(parts.count > 1 ? parts[1] : "")
                                        .font(.caption)
                                        .foregroundStyle(.secondary)
                                }

                                Spacer()

                                Image(systemName: "chevron.right")
                                    .font(.caption)
                                    .foregroundStyle(.tertiary)
                            }
                            .padding(14)
                            .background(.white.opacity(0.06))
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                            .padding(.horizontal)
                        }
                    }
                }
                .padding(.bottom, 20)
            }
            .navigationTitle("${name}")
            .navigationBarTitleDisplayMode(.large)
        }
        .preferredColorScheme(.dark)
    }
}`,
  };

  function genMain() {
    const c = getCfg();
    const name = window.state.appName;
    let code = 'import SwiftUI\n\nstruct ContentView: View {\n';

    if (c.sf.length) {
      code += `    @State private var selectedTab = 0\n\n    var body: some View {\n        TabView(selection: $selectedTab) {\n`;
      c.labels.forEach((l, i) => {
        const lay = window.state.tabLayouts[i] || 'appstore';
        const vn = lay.charAt(0).toUpperCase() + lay.slice(1) + 'View';
        code += `            ${vn}()\n                .tabItem {\n                    Image(systemName: "${c.sf[i]}")\n                    Text("${l}")\n                }\n                .tag(${i})\n`;
      });
      code += `        }\n        .tint(AppTheme.primary)\n    }\n}\n\n`;
    } else {
      const lay = window.state.tabLayouts[0] || 'appstore';
      const vn = lay.charAt(0).toUpperCase() + lay.slice(1) + 'View';
      code += `    var body: some View {\n        ${vn}()\n    }\n}\n\n`;
    }

    // Generate unique real views
    const seen = new Set();
    Object.values(window.state.tabLayouts).forEach(lay => {
      if (seen.has(lay)) return;
      seen.add(lay);
      const gen = viewCode[lay];
      if (gen) {
        code += gen(name) + '\n\n';
      }
    });

    code += `#Preview {\n    ContentView()\n}`;
    return code;
  }

  function genAppEntry() {
    const safeName = window.state.appName.replace(/[^a-zA-Z0-9]/g, '') || 'MyApp';
    return `import SwiftUI\n\n@main\nstruct ${safeName}App: App {\n    var body: some Scene {\n        WindowGroup {\n            ContentView()\n        }\n    }\n}`;
  }

  return { genTheme, genModel, genMain, genAppEntry };
})();
