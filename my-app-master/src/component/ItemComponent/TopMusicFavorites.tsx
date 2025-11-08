import { Songs } from "src/component/Item/interface";
import { IconType } from "react-icons";
import { FaPlus, FaPlay } from "react-icons/fa";
import styled from "styled-components";
import { IconComponent } from "../IconComponent";
import { useDispatch } from "react-redux";
import { setSong, setPlaylist, playSong } from "src/redux/actions";

export const TopMusic = ({
  data,
  title,
  type,
  componentIcon: ComponentIcon,
  color,
}: {
  data: Songs[];
  title?: string;
  type?: string;
  componentIcon?: IconType;
  color: string;
}) => {
  const dispatch = useDispatch();

  const handlePlaySong = (song: Songs) => {
    // Convert song format to match MusicPlayer expectations
    const formattedSong = {
      id: song.id,
      title: song.nameSong,
      artist: song.nameSinger,
      url: song.audioUrl || song.src, // Use audioUrl if available, fallback to src
      albumArt: song.src
    };

    dispatch(setSong(formattedSong));
    dispatch(playSong());
  };

  const handlePlayAll = () => {
    // Convert all songs to playlist format
    const playlist = data.map(song => ({
      id: song.id,
      title: song.nameSong,
      artist: song.nameSinger,
      url: song.audioUrl || song.src, // Use audioUrl if available, fallback to src
      albumArt: song.src
    }));

    dispatch(setPlaylist(playlist));
    dispatch(setSong(playlist[0]));
    dispatch(playSong());
  };

  return (
    <Container>
      <Header>
        <Title>{title}</Title>
        <Type style={{ color }}>{type}</Type>
      </Header>
      <div className="inline-flex">
        <MusicList>
          {data &&
            data.map((item, index) => (
              <MusicItem key={index}>
                <MusicImage src={item.src} alt={`${index}`} />
                <ContentWrapper>
                  <TextWrapper>
                    <SongTitle>{item.nameSong}</SongTitle>
                    <Details>
                      <SingerName>{item.nameSinger}</SingerName>
                    </Details>
                  </TextWrapper>
                  <IconWrapper>
                    <PlayButton onClick={() => handlePlaySong(item)}>
                      <FaPlay size={12} />
                    </PlayButton>
                    {ComponentIcon ? (
                      <IconComponent
                        icon={ComponentIcon}
                        size={16}
                        color={color}
                      />
                    ) : null}{" "}
                    {/* Dynamic Icon */}
                  </IconWrapper>
                </ContentWrapper>
              </MusicItem>
            ))}
        </MusicList>
        <ViewAllContainer>
          <AddButton onClick={handlePlayAll}>
            <IconComponent icon={FaPlus} color="#FFF" size={24} />
          </AddButton>
          <ViewAllText>Play All</ViewAllText>
        </ViewAllContainer>
      </div>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  display: inline-flex;
  margin-bottom: 18px;
  margin-top: 40px;
`;

const Title = styled.h1`
  color: #fff;
  font-size: 32px;
  font-weight: 500;
`;

const Type = styled.h1`
  color: #ee10b0;
  font-size: 32px;
  margin-left: 0.5rem;
  font-weight: 500;
`;

const MusicList = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;



const MusicImage = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 8px;
  object-fit: cover; /* Ensure image covers the container */
`;

const ContentWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 150px;
  position: relative;
  margin-top: 9px;
`;

const TextWrapper = styled.div`
  flex: 1;
`;

const SongTitle = styled.h2`
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  width: 125px;
  text-align: start;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Details = styled.div`
  display: flex;
  justify-content: space-between;
`;

const SingerName = styled.h3`
  font-size: 12px;
  font-family: serif;
  color: #fff;
`;

const IconWrapper = styled.div`
  position: absolute;
  right: 0px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const PlayButton = styled.button`
  background: rgba(29, 185, 84, 0.8);
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
  transition: all 0.2s ease;
  opacity: 0;
  transform: scale(0.8);

  &:hover {
    background: #1db954;
    transform: scale(1);
  }
`;

const MusicItem = styled.button`
  padding: 10px;
  background-color: #1f1f1f;
  border-radius: 10px;
  width: 169px;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0px 5px 5px #000;
    transform: scale(1.01);

    ${PlayButton} {
      opacity: 1;
      transform: scale(1);
    }
  }
`;

const ViewAllContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-left: 16px;
`;

const AddButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  background-color: #1e1e1e;
  border-radius: 50%;
  &:active {
    opacity: 0.7;
  }
`;

const ViewAllText = styled.h3`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  margin-top: 8px;
  text-align: center;
  width: 60px;
`;
