/** The game's display name on the site. Technical names that still exist in the game's files
 *  (Cubeforge.uproject, Source/Cubeforge, %LOCALAPPDATA%\Cubeforge, CubeforgeEditor...) are kept,
 *  so the commands in the docs keep working until the game itself is renamed. */
export const GAME_NAME = 'Cubicforge';
const OLD_NAME = /(?<![\\/\w])Cubeforge(?![\\/\w]|\.uproject)/g;

/** Text with the old display name replaced by the new one. */
export function renameGame(text) {
  return text.replace(OLD_NAME, GAME_NAME);
}
