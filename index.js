
import fs from "fs/promises";
import { spawn } from "child_process";

const lyrics = JSON.parse(
    await fs.readFile("./lyrics.json", "utf-8")
);

const player = spawn("C:\\ffmpeg\\bin\\ffplay.exe", [
    "-nodisp",
    "-autoexit",
    "-loglevel", "quiet",
    "./songs/song3.mp3"
]);

let currentIndex = 0;
let startTime;

console.log("🎵 Music Player Started!");

player.once("spawn", () => {
    startTime = Date.now();

    const interval = setInterval(() => {
        const currentTime = (Date.now() - startTime) / 1000;

        while (
            currentIndex < lyrics.length &&
            currentTime >= lyrics[currentIndex].start
        ) {
            console.log(lyrics[currentIndex].text);
            currentIndex++;
        }
    }, 50);

    player.once("close", () => {
        clearInterval(interval);
        console.log("🎵 Song Finished!  Follow for more Updates");
    });
});

player.on("error", (err) => {
    console.error("Player Error:", err.message);
});
