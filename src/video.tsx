type Props =
{
    videoName : string;
}

function Video({videoName}: Props)
{
    return (
      <iframe
      src={videoName}
      width="560" 
      height="315"
      allow="autoplay; fullscreen"
    />
    );
}

export default Video;