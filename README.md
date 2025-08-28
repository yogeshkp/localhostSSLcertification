
# Creating a localhost with https SSL on the browser:

✅ Step 1: Make sure OpenSSL is installed
Open PowerShell and run:
openssl version

If you see a version (e.g. OpenSSL 3.x), you’re good.


If you see “command not found”, you need to install OpenSSL first.



✅ Step 2: Create a config file
Inside your Node project folder, create a file called localhost.conf with this content:
[req]
default_bits       = 2048
distinguished_name = req_distinguished_name
req_extensions     = req_ext
x509_extensions    = v3_ca
prompt             = no

[req_distinguished_name]
CN = localhost

[req_ext]
subjectAltName = @alt_names

[v3_ca]
subjectAltName = @alt_names

[alt_names]
DNS.1 = localhost


✅ Step 3: Generate the cert + key
In PowerShell, go to your project folder:
Run this OpenSSL command:
openssl req -x509 -nodes -days 365 -newkey rsa:2048 `
  -keyout localhost.key -out localhost.crt `
  -config localhost.conf -extensions req_ext

✅ After this you will have:
localhost.key


localhost.crt


in your project folder.

✅ Step 4: Use in Node.js
Update your index.js:
import https from "https";
import fs from "fs";
import express from "express";

const app = express();
app.get("/", (req, res) => res.send("Hello HTTPS!"));

const options = {
  key: fs.readFileSync("./localhost.key"),
  cert: fs.readFileSync("./localhost.crt"),
};

https.createServer(options, app).listen(3000, () => {
  console.log("Server running at https://localhost:3000");
});


✅ Step 5: Trust the certificate
Double-click localhost.crt.


Click Install Certificate…


Choose Local Machine → Next.→  Browse


Select Trusted Root Certification Authorities → Finish.


Restart your browser.



🚀 After that, go to 👉 https://localhost:3000 and you should see the green padlock or hover over the ssl button you can see the connection is secure
