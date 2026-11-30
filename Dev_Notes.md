# How to run Project
 - Run this command `ip route show | grep -i default | awk '{ print $3 }'` to get the Window's IP
 - Set the IP in `.env` file as BACKEND_URL
 - Run the project using `bun run dev`
