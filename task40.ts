function makeAlbum40(artist: string, title: string, tracks?: number) {
  const album: any = { artist, title };
  if (tracks !== undefined) album.tracks = tracks;
  return album;
}
console.log(makeAlbum40("Nusrat","Rags"));
console.log(makeAlbum40("The Weeknd","After Hours",11));
console.log(makeAlbum40("Adele","21"));
