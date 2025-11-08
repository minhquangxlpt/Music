# Hướng dẫn sử dụng Music Player

## Tổng quan
Trình phát nhạc đã được cải thiện với giao diện hiện đại tương tự nhaccuatui.com, bao gồm các tính năng:
- Phát/Tạm dừng nhạc
- Chuyển bài trước/sau
- Phát ngẫu nhiên (Shuffle)
- Lặp lại (Repeat): Tắt / Lặp tất cả / Lặp một bài
- Điều chỉnh âm lượng
- Xem danh sách phát (Queue)
- Thanh tiến trình với thời gian

## Cách sử dụng

### 1. Import các actions cần thiết

```typescript
import { useDispatch } from 'react-redux';
import { setSong, setPlaylist, playSong } from 'src/redux/actions';
```

### 2. Phát một bài hát đơn lẻ

```typescript
const dispatch = useDispatch();

const handlePlaySong = (song: any) => {
  dispatch(setSong(song));
  dispatch(playSong());
};
```

### 3. Phát một playlist

```typescript
const handlePlayPlaylist = (songs: any[], startIndex: number = 0) => {
  dispatch(setPlaylist(songs));
  dispatch(setSong(songs[startIndex]));
  dispatch(playSong());
};
```

### 4. Cấu trúc dữ liệu bài hát

Music Player hỗ trợ nhiều định dạng dữ liệu:

**Định dạng 1 (Mới):**
```typescript
{
  id: 1,
  title: "Tên bài hát",
  artist: "Tên nghệ sĩ",
  url: "https://example.com/song.mp3",
  albumArt: "https://example.com/cover.jpg"
}
```

**Định dạng 2 (Hiện tại trong project):**
```typescript
{
  id: 1,
  nameSong: "Tên bài hát",
  nameSinger: "Tên nghệ sĩ",
  src: "https://example.com/song.mp3"
}
```

**Định dạng 3 (Hỗn hợp):**
```typescript
{
  id: 1,
  title: "Tên bài hát",
  artistName: "Tên nghệ sĩ",
  audioUrl: "https://example.com/song.mp3",
  image: "https://example.com/cover.jpg"
}
```

### 5. Ví dụ sử dụng trong component

```typescript
import React from 'react';
import { useDispatch } from 'react-redux';
import { setSong, setPlaylist, playSong } from 'src/redux/actions';
import { SONGS_WEEKLY } from 'src/component/Item/data';

const MyComponent: React.FC = () => {
  const dispatch = useDispatch();

  const handlePlayAll = () => {
    // Chuyển đổi định dạng dữ liệu nếu cần
    const playlist = SONGS_WEEKLY.map(song => ({
      id: song.id,
      title: song.nameSong,
      artist: song.nameSinger,
      url: song.src, // Cần URL audio thực tế
      albumArt: song.src
    }));
    
    dispatch(setPlaylist(playlist));
    dispatch(setSong(playlist[0]));
    dispatch(playSong());
  };

  const handlePlaySingle = (song: any) => {
    const formattedSong = {
      id: song.id,
      title: song.nameSong,
      artist: song.nameSinger,
      url: song.src, // Cần URL audio thực tế
      albumArt: song.src
    };
    
    dispatch(setSong(formattedSong));
    dispatch(playSong());
  };

  return (
    <div>
      <button onClick={handlePlayAll}>Phát tất cả</button>
      {SONGS_WEEKLY.map(song => (
        <div key={song.id} onClick={() => handlePlaySingle(song)}>
          {song.nameSong} - {song.nameSinger}
        </div>
      ))}
    </div>
  );
};
```

## Các tính năng

### Shuffle (Phát ngẫu nhiên)
- Click vào nút shuffle để bật/tắt
- Khi bật, playlist sẽ được xáo trộn ngẫu nhiên

### Repeat (Lặp lại)
- Click vào nút repeat để chuyển giữa các chế độ:
  - Tắt: Không lặp lại
  - Lặp tất cả: Lặp lại toàn bộ playlist
  - Lặp một bài: Lặp lại bài hiện tại (hiển thị số "1")

### Queue (Danh sách phát)
- Click vào nút danh sách để mở/đóng panel danh sách phát
- Click vào bài hát trong danh sách để chuyển bài
- Bài hát đang phát sẽ được highlight

### Volume (Âm lượng)
- Hover vào nút âm lượng để hiển thị slider
- Click vào nút để tắt/bật tiếng
- Kéo slider để điều chỉnh âm lượng (0-100%)

## Responsive Design
- Music Player tự động điều chỉnh layout trên mobile
- Queue panel sẽ full-width trên mobile
- Các controls được sắp xếp lại cho phù hợp với màn hình nhỏ

## Lưu ý
- Đảm bảo URL audio là hợp lệ và có thể truy cập được
- Music Player sẽ tự động ẩn khi không có bài hát nào được chọn
- Trình phát sử dụng HTML5 Audio API, cần hỗ trợ từ trình duyệt

