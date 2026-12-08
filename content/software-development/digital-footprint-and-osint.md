---
title: Digital footprint and OSINT
summary: For people who post everything. What your posts give away, how small pieces get joined, and how to clean up.
---

> [!aha] One post is one puzzle piece and looks harmless. A hundred posts are the whole picture: where you study, when you are home, and what you look like.

## Your footprint

| Kind | Comes from | Example |
|---|---|---|
| **Active** | What you post yourself | Photos, comments, stories, reviews |
| **Passive** | Collected while you use things | Location history, cookies, app permissions |
| **Others'** | What people post about you | A friend tags you, a school posts a name list |

Deleting your copy does not delete screenshots, shares or archives.

## What OSINT is

**OSINT** (open-source intelligence) is gathering facts from public sources. Journalists use it to check whether a photo is real, and security teams use it to see what their company exposes. Scammers and stalkers use the same public facts. No hacking is needed, because you published it.

## What a post gives away

| You post | It can reveal |
|---|---|
| Selfie in uniform or with a name tag | School, full name, class |
| "First day at my new home" | The street, from signs, gates and the view |
| Boarding pass or concert ticket | The barcode holds booking details |
| Daily gym or cafe check-in | Where you are, and when you are not home |
| Photo of new keys | A key can be copied from a clear picture |
| Desk or screen photo | Emails, notes, passwords on paper |
| Holiday photos while away | Your house is empty |
| Birthday and pet's name | Answers to password reset questions |
| The same username everywhere | All your accounts belong to one person |

## How pieces get joined

An invented example. None of these posts gives much alone:

1. A story shows a uniform, so the **school** is known.
2. A sports post tags a team, so a **full name** and class appear.
3. Weekly check-ins show **where and when**.
4. A birthday post and a dog's name suggest **password answers**.

Now a stranger can send a very believable message: "Hi, I am from your club, please confirm the code we just sent." That is why scams work better on people who share a lot.

## Hidden data in photos

A photo file can carry **EXIF** data: time, camera model and sometimes the exact GPS position. Many social apps remove it when they upload, but sending the original file by email, cloud link or "send as file" may keep it. Turn off location in your camera if you do not need it. The background still talks even when EXIF is gone.

## Mistakes that leak a login

| What people do | What goes wrong |
|---|---|
| Screenshot a login **QR code** (LINE, Discord, game) or scan one a stranger sent | Whoever uses that code can end up signed in to the account |
| Send a one-time code to a "friend" or "staff" | They finish signing in as you |
| Post a screenshot with the browser tabs, address bar or notifications showing | Email address, private links, codes in a notification preview |
| Stream or record the screen without muting notifications | A code or private message appears live, and viewers can replay it |
| Keep passwords in a note, chat to yourself or a photo | One stolen phone or account opens everything |
| Stay signed in on a school or shop computer | The next person is you |
| Share a game or streaming account with friends | The password travels further than you think |
| Install a "free skin", cheat or cracked program | It can steal saved passwords and signed-in sessions |
| Add browser extensions without checking | Some can read every page you open |
| Follow a "prove you are human" page that says to paste a command into your computer | You run the attacker's program yourself. A real check never asks this |
| Press "Allow" on a sign-in request you did not start | You let the other person in |

## Mistakes that leak where you are

| What people do | What goes wrong |
|---|---|
| Post a story from the place while still there | Anyone can go there now |
| Record a run or bike ride publicly | The map starts and ends at your door. In 2018 a public fitness heatmap even showed the outlines of military bases |
| Leave friend maps on (Snap Map and similar) | Followers see you move all day |
| Post the view from your window or balcony | Buildings in the view can be matched on a map |
| Show a house number, condo lobby, car plate or parcel label | Home address |
| Post your class timetable or work shift | When and where to find you, and when you are away |
| Write reviews of places near home under your real name | A map of your daily life |

## Someone who knows the place can find you

> [!warn] Turning GPS off is not enough. Anyone who knows your district, your city or that kind of place can recognise it from the picture alone.

It does not take a hacker. A neighbour, a classmate, a delivery rider or a person who has simply been there only needs one thing they know. Some people also practise this as a skill, and can narrow down a place from details most of us never notice.

| In your photo | What it can tell |
|---|---|
| **Roads and signs**: lane lines, kerb colours, sign shapes, the language | Country, area, sometimes the exact road |
| **Nature and sky**: trees, soil, hills, shadows | Region, direction you face, rough time of day |
| **Buildings and wires**: roofs, window styles, power poles, towers far away | Neighbourhood, and which side of a landmark you are on |
| **Small details**: shop names, bins, motorbike taxi vests, plates, reflections in glass | The exact street or building |

One clue gives a guess. Several clues together can give one spot, and several posts from the same window give your home.

**How the search usually narrows**

| Step | Starts from | Narrows to |
|---|---|---|
| 1 | Your **stories, posts and tags**, including friends' | Where you tend to go, and with whom |
| 2 | **Highways and transport stations** in the background | A part of the city, a route you use |
| 3 | The jackpot: a **skyline** or the view around you | Which direction and roughly how far from known buildings |
| 4 | A **satellite view** to compare | The building itself |

You cannot stop satellite pictures. You **can** stop giving the first three steps.

**Protect yourself**

- Post **after** you have left
- Never show the view from home: window, balcony, gate or front of the house
- Share posts that show places with **close friends only**

## Case study: from one night photo to a hotel

No name, no caption, no GPS. Only a balcony at dusk.

![1. The sample: a balcony at dusk with plants, an elevated road and a tall building with a lit sign](assets/OSINT/1-sample.jpg)

**1. Read the sample.** An elevated road crosses the background, with a tall office block beside it.

![2. Satellite map of a Bangkok expressway interchange next to the Ari side streets](assets/OSINT/2-expressway-map.jpg)

**2. Follow the tollway.** The shape of the elevated road, and where it could pass a building like that, gives a candidate area: the Sirat Expressway near Ari.

![3. Street view from the expressway looking across rooftops at Bangkok towers](assets/OSINT/3-street-view.jpg)

**3. Compare heights.** Street view from the road shows which parts of Bangkok have towers that tall, and how they line up from each spot.

![4. Another rooftop photo of the city, with a barbecue grill in front and distinctive towers behind](assets/OSINT/4-rooftop-view.jpg)

**4. Look for the same view.** Once the section is known, search for other pictures taken around it that show the big buildings, then keep matching small details.

![5. Satellite map with a pin on The LOCAL Ari, a few streets from the expressway](assets/OSINT/5-hotel-map.jpg)

**5. Satellite overview.** The details point to one place: the hotel **The LOCAL Ari**.

Map and street view images: Google.

> [!warn] The balcony was only decoration for the person posting. The road and the building behind it were the address. Look **past** your subject before you post.

## Mistakes that leak identity and money

| What people post | What goes wrong |
|---|---|
| ID card, passport or house registration, even partly covered | Used to open accounts or pretend to be you. The laser code on the back of a Thai ID card is used to verify you |
| Bank card, front or back | Card number and security code can be used to pay |
| Transfer slip | Full name, bank, part of the account number and a QR code |
| Parcel label thrown out or photographed | Name, phone, address and what you buy |
| Exam admission slip, student card, name list with scores | Student number, ID number, school |
| Medical paper or hospital wristband | Health data that you cannot take back |
| Signature on a form | Can be copied |
| "Lost wallet" post showing the whole card | The finder is not the only one reading |

## Mistakes with files and tools

- Sharing a Drive file or form as **anyone with the link** and posting the link in a public group
- Collecting classmates' data in a form whose results everyone can open
- Covering text with a see-through marker or light blur: use a **solid block**, then check the saved image
- Sending a whole screenshot when one cropped line was enough
- Pasting passwords, API keys or other people's data into a chatbot or online converter
- Pushing a `.env` file or a database export to a public GitHub repository
- Posting a meeting link in public, so strangers walk in
- Selling or giving away a phone or laptop without signing out and resetting it

## Mistakes with people

- Accepting follow requests from anyone with a friendly photo
- Answering "which school are you from?" and the next five questions to a stranger in a game
- Sending a private photo and trusting it will stay private
- Believing a voice or video call is real because it looks right. Voices can be faked, so call back on a number you already have, or agree on a family code word
- Posting about a relative, such as their illness or that they are home alone

> [!warn] If someone threatens to share a private picture of you, it is not your fault. Do not pay and do not send more. Save the evidence and tell a trusted adult or the police.

## Treat data like cash

| Level | Examples | Rule |
|---|---|---|
| **Secret** | Password, one-time code, recovery code, API key | Never share, never photograph |
| **Sensitive** | ID number, health, bank, home address | Only to those who truly need it |
| **Personal** | Birthday, school, phone, daily routine | Share with people you know |
| **Public** | What you are happy for anyone to keep for ever | Post freely |

Other people's data has the same levels. In Thailand the Personal Data Protection Act (PDPA) limits how organisations collect and use it, and posting someone's details can also break other laws.

**A screenshot is a new picture.** Capturing a photo on your screen normally does not copy its EXIF, so the original GPS position and camera model are left behind. It is not a clean picture though: the file name or file details can still show when you captured it, and **everything visible stays**, including skylines, signs, tabs and notifications. Crop first, and cover what is left with a solid block.

## Audit yourself

Do this about yourself only.

| Step | Do |
|---|---|
| 1 | Search your full name, nickname, username and phone number, signed out or in a private window |
| 2 | Open your profile the way a stranger sees it ("View as" where the app has it) |
| 3 | Scroll to your oldest posts and delete or hide what you would not post today |
| 4 | Check whether your email is in a known leak at [haveibeenpwned.com](https://haveibeenpwned.com) |
| 5 | Remove old apps connected to your accounts, and close accounts you do not use |

## Settings to change today

- Make personal accounts private, and remove followers you do not know
- Hide birthday, phone number, email and friend list
- Review tags before they show on your profile
- Turn off live location sharing, or limit it to family
- Give apps location, contacts and camera access only when needed

## Good security habits

| When | Habit |
|---|---|
| Before posting | Ask: would I give this to a stranger on the street? |
| Posting a place | Post **after** you leave, not while you are there |
| Taking the photo | Check the background for names, addresses, plates, screens |
| Posting friends | Ask first, their footprint is not yours to spend |
| Quizzes ("your first pet + your street") | Skip them: they collect reset answers |
| Reset questions | Use made-up answers and keep them in your password manager |
| Every few months | Repeat the audit |

Passwords and two-step sign-in are in [Staying safe online](chapter.html#how-computers-work/staying-safe-online).

> [!warn] Looking someone up to follow, harass or expose them can be a crime, even when every fact was public. Use these ideas to protect yourself and, with their consent, people close to you.

## If your information is exposed

1. Take screenshots with dates and links before anything disappears.
2. Report the post to the platform and ask for removal.
3. Do not argue with the person or pay them.
4. Change passwords and reset answers that may be known.
5. Tell a parent or teacher. In Thailand, report to [thaipoliceonline.go.th](https://www.thaipoliceonline.go.th).

If someone threatens you or knows where you are, call the police: **191** in Thailand.

## Try it

1. Do audit steps 1 and 2, and write down three facts a stranger could learn.
2. Remove or hide those three.
3. Check one old photo of yours for location data.
