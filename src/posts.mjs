// One entry per writeup. To add a post: put the .md (and its images) in /content,
// add a line here, then run `npm run build`.
//   [slug, title, category, date, file or pdf, summary]
const K = '3108-CTF-KembaraTuah/', N = 'N3XT_L3V3L CTF/', G = 'GreyCTF2025/', I = 'ICS-CTF/';

export const EVENTS = [
  { id: 'prolabs', name: 'HTB Pro Labs', about: 'Multi-host Hack The Box labs. Flags are redacted.', posts: [
    ['htb-poo', 'P.O.O.', 'Pentest', '2026-11-08', 'HTB PRO LABS/HTB_POO_Complete_Writeup.md', 'From an exposed .DS_Store to linked SQL servers, IPv6 WinRM, Kerberoasting and the domain controller.'],
    ['htb-dante', 'Dante', 'Pentest', '2026-10-24', 'HTB PRO LABS/HTB_Dante_Complete_27_Flag_Writeup.md', 'The whole Dante network, host by host: WordPress foothold, Ligolo pivots, two domains and 27 flags.'],
  ] },
  { id: 'machines', name: 'HTB Machines', about: 'Single Hack The Box machines. Flags are redacted.', posts: [
    ['htb-layover', 'Layover', 'Pentest', '2026-10-24', 'HTB-Machines/HTB_Layover_Writeup.md', 'Sniffing open airport Wi-Fi, a Craft CMS RCE, decrypting an app credential, then CUPS to root.'],
    ['htb-touch', 'Touch', 'Pentest', '2026-10-24', 'HTB-Machines/HTB_Touch_Writeup.md', 'Breaking out of an RDP kiosk and hijacking a printer plugin to reach SYSTEM.'],
    ['htb-codeparttwo', 'CodePartTwo', 'Pentest', '2025-10-08', 'HTB-Machines/codeparttwo/codeparttwo.md', 'A js2py sandbox escape for the shell, a cracked hash for the user, npbackup-cli for root.'],
  ] },
  { id: 'sherlocks', name: 'HTB Sherlocks', about: 'Defensive investigations on Hack The Box.', posts: [
    ['sherlock-romcom', 'RomCom', 'Forensics', '2025-10-08', 'HTB-SHERLOCK/RomCOm/walkthrough.md', 'Tracing a WinRAR path traversal (CVE-2025-8088) through the MFT and USN journal.'],
  ] },
  { id: 'nexsec', name: 'NEXSEC 2025', about: 'Full writeup as a PDF.', posts: [
    ['nexsec-2025', 'NEXSEC 2025 writeup', 'PDF', '2025-12-15', 'NEXSEC2025/NEXSEC 2025.pdf', 'All solved challenges in one document.'],
  ] },
  { id: 'kernel0', name: 'KernelØ CTF 2025', about: 'Full writeup as a PDF. 1st place, GMI.', posts: [
    ['kernel0-2025', 'KernelØ CTF writeup', 'PDF', '2025-12-15', 'Kernel0CTF2025/KERNELØ-CTF 2025.pdf', 'All solved challenges in one document.'],
  ] },
  { id: 'satria', name: '3108 Satria 2025', about: 'Full writeup as a PDF.', posts: [
    ['satria-2025', '3108 Satria writeup', 'PDF', '2025-09-21', '3108_Satria_2025/Ha1qal-writeup.pdf', 'All solved challenges in one document.'],
  ] },
  { id: 'siber-siaga', name: 'Siber Siaga 2025', about: "Team T'One's writeup as a PDF.", posts: [
    ['siber-siaga-2025', 'Siber Siaga writeup', 'PDF', '2025-09-21', "SIBER_SIAGA_25/T'One writeup.pdf", 'All solved challenges in one document.'],
  ] },
  { id: 'n3xt', name: 'N3XT L3V3L CTF', posts: [
    ['n3xt-common-ground', 'Common Ground', 'Crypto', '2025-08-26', N + 'Common Ground(crypto).md', 'Two RSA mistakes in one: a common modulus attack for the AES key, then Håstad broadcast.'],
    ['n3xt-hidden-yet-bare', 'Hidden, Yet Bare', 'Crypto', '2025-08-26', N + 'Hidden, Yet Bare(Crypto).md', 'One message, one modulus, two exponents: a common modulus attack.'],
    ['n3xt-bypass-password', 'Bypass Password', 'Reversing', '2025-08-26', N + 'Bypass Password(RE).md', 'Unpacking a PyInstaller binary and reading the password from its bytecode.'],
    ['n3xt-in-the-dark', 'In the Dark for Light', 'Reversing', '2025-08-26', N + 'In the dark for light(RE).md', 'Agent codes and a secret key, all sitting in the output of strings.'],
    ['n3xt-vault-door', 'Vault Door', 'Reversing', '2025-08-26', N + 'Vault Door(RE).md', 'Opening the vault, in two screenshots.'],
    ['n3xt-robots', 'Are You Robot?', 'Web', '2025-08-26', N + 'robots(web).md', 'Half the flag from a hijacked drag and drop, half from robots.txt.'],
    ['n3xt-malware', 'Malware', 'OSINT', '2025-08-26', N + 'Malware(OSINT).md', 'Naming a famous piece of malware.'],
    ['n3xt-welcome', 'Welcome', 'Misc', '2025-08-26', N + 'Welcome.md', 'The warm-up flag.'],
  ] },
  { id: 'ics', name: 'ICS CTF', posts: [
    ['ics-bank', 'Bank', 'Blockchain', '2025-07-01', I + 'Bank.md', 'Minting and withdrawing NFTs from a contract, straight from the browser console.'],
    ['ics-truth-or-lie', 'Truth or Lie', 'Crypto', '2025-07-01', I + 'truth or lie.md', 'Winning a guessing game by solving subset sum with meet-in-the-middle.'],
    ['ics-mindfulness', 'Mindfulness', 'Crypto', '2025-07-01', I + 'mindfullnes.md', 'Undoing doubled RSA values, then using the totient to get the second half.'],
    ['ics-crackme', 'Crackme', 'Reversing', '2025-07-01', I + 'crackme.md', 'Rebuilding a 52-byte buffer from constants and XORing it with 0x7F.'],
    ['ics-babyweb', 'Babyweb', 'Web', '2025-07-01', I + 'Babyweb.md', 'Slipping past a string filter by sending an array instead.'],
  ] },
  { id: 'grey', name: 'GreyCTF 2025', posts: [
    ['grey-idk', 'IDK', 'Crypto', '2025-06-06', G + 'Idk.md', 'Two zero-knowledge transcripts leak different square roots, and that factors N.'],
    ['grey-uwusignatures', 'Uwusignatures', 'Crypto', '2025-06-06', G + 'Uwusignatures.md', 'A signature scheme that leaks its nonce, so we forge our own.'],
    ['grey-reversing-101', 'Reversing 101', 'Reversing', '2025-06-06', G + 'reversing 101.md', 'A guided first crackme: strlen, gdb, and RC4 with a known key.'],
    ['grey-connection-issues', 'Connection Issues', 'Forensics', '2025-06-06', G + 'connection issues.md', 'Base64 hidden across ARP packets in a capture.'],
    ['grey-elijah', "Elijah's Sequential CTF", 'Misc', '2025-06-06', G + 'elijah.md', 'A small dynamic programming problem.'],
  ] },
  { id: 'kembara', name: '3108 CTF: Kembara Tuah', about: 'Malaysian history and culture, one state at a time. Questions are in Malay.', posts: [
    ['3108-zzzzz', 'zZzZz', 'Crypto', '2025-05-13', K + 'Cryptography/zZzZz.md', 'Sleepy ciphertext, a website, and some hex.'],
    ['3108-syah-sesat', 'Syah Sesat', 'Crypto', '2025-05-13', K + 'Cryptography/Syah Sesat.md', 'Vigenère, then read it backwards.'],
    ['3108-sembunyi', 'Sembunyi', 'Crypto', '2025-05-13', K + 'Cryptography/Sembunyi.md', 'A document written in whitespace.'],
    ['3108-sambungan-telefon', 'Sambungan Telefon', 'Crypto', '2025-05-13', K + 'Cryptography/Sambungan telefon.md', 'Digits that draw letters on a phone keypad.'],
    ['3108-pandak-lam', 'Pandak Lam', 'Crypto', '2025-05-13', K + 'Cryptography/Pandak Lam.md', 'A substitution cipher, solved with quipqiup.'],
    ['3108-mesej-rahsia', 'Mesej Rahsia', 'Crypto', '2025-05-13', K + 'Cryptography/Mesej Rahsia.md', 'Finishing an incomplete script to get its output.'],
    ['3108-kekacauan-huruf', 'Kekacauan Huruf', 'Crypto', '2025-05-13', K + 'Cryptography/Kekacauan Huruf.md', 'Reversing an encryption script with its key.'],
    ['3108-jauh-bini-umohnya', 'Jauh Bini Umohnya', 'Crypto', '2025-05-13', K + 'Cryptography/Jauh Bini Umohnya.md', 'Multi-tap SMS code for a way home.'],
    ['3108-car-fire', 'Car Fire', 'Crypto', '2025-05-13', K + 'Cryptography/Car Fire.md', 'A pantun hiding a rail fence cipher.'],
    ['3108-tanpa-nama-3', 'Tanpa Nama 3', 'Crypto', '2025-05-13', K + 'Cryptography/tanpa nama 3.md', 'Fixing broken code to get the flag.'],
    ['3108-sultan-yang-hilang', 'Sultan Yang Hilang', 'Web', '2025-05-13', K + 'Web/Sultan yang hilang.md', 'Finding the missing Sultan of Kelantan with Burp Suite.'],
    ['3108-wordle-bahasa-utaqa', 'Wordle Bahasa Utaqa', 'Web', '2025-05-13', K + 'Web/Wordle Bahasa Utaqa.md', 'Wordle, but in northern Malay dialect.'],
    ['3108-kontras', 'Kontras', 'Forensics', '2025-05-13', K + 'Forensic/Kontras.md', 'A document that was not redacted properly.'],
    ['3108-makanan-popular', 'Makanan Popular', 'Forensics', '2025-05-13', K + 'Forensic/Makanan Popular.md', 'Searching a broken file in a hex editor.'],
    ['3108-mamu-kasi-tau', 'Mamu Kasi Tau', 'Forensics', '2025-05-13', K + 'Forensic/Mamu Kasi Tau.md', 'Reversed audio.'],
    ['3108-cordini', 'Cordini', 'Forensics', '2025-05-13', K + 'Forensic/Cordini.md', 'A flag from the event Discord.'],
    ['3108-rawsec', 'RawSEC', 'OSINT', '2025-05-13', K + 'OSINT/Rawsec.md', "Tracking down RawSEC's latest CTF."],
    ['3108-tinggi-lagi', 'Tinggi Lagi', 'OSINT', '2025-05-13', K + 'OSINT/Tinggi Lagi.md', 'Coordinates of a tower that was never built.'],
    ['3108-yayasan-digital-malaysia', 'Yayasan Digital Malaysia', 'OSINT', '2025-05-13', K + 'OSINT/YAYASANDIGITALMALAYSIA.md', 'Finding the right TikTok account.'],
    ['3108-cer-cari', 'Cer Cari', 'Misc', '2025-05-13', K + 'Misc/Cer Cari.md', 'Which year matters most to Sabah?'],
    ['3108-pahlawan-lagenda', 'Pahlawan Lagenda', 'Misc', '2025-05-13', K + 'Misc/Pahlawan Lagenda.md', 'Searching the Hikayat Hang Tuah for a flag.'],
    ['3108-perigi', 'Perigi', 'Misc', '2025-05-13', K + 'Misc/Perigi.md', 'Who poisoned the well the second time?'],
  ] },
];

export const NOTES = [
  ['pwn-notes', 'Pwn notes', 'Notes', '2026-10-16', 'notes/pwn_notes.md', 'Stack overflows, PIE, canaries, libc leaks, ROP and format strings, in one cheat sheet.'],
  ['malware-notes', 'Malware analysis toolkit', 'Notes', '2025-06-15', 'notes/Malware Notes.md', 'A triage workflow and the tools I use for documents, .NET, disassembly and debugging.'],
];
