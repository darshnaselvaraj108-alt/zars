# Zephyr

**One-line pitch:** An emergency assistance app for Priya during asthma episodes so someone nearby can help right away.

## 1. The person and the problem

**Person:** Priya, our college-going roommate who uses Rapido for college transportation.

**Pain:** Priya experiences unpredictable asthma episodes. Last week, an ambulance failed to reach her on time.

## 2. When and where they use it

During an asthma episode (such as on a Rapido ride), Priya cannot use her phone. Someone nearby picks up Priya's phone and uses Zephyr right away.

## 3. Features (most important first)

1. One-tap emergency contact calling.
2. Open Google Maps to find nearby hospitals and their contact details.
3. Display Priya's emergency information clearly on one screen.

## 4. The story of use

1. Priya has an asthma episode on her Rapido ride and cannot use her phone.
2. Someone nearby opens Zephyr on Priya's phone.
3. They see Priya's saved emergency info right away.
4. They tap a button to call Priya's emergency contact.
5. They tap a button to open Google Maps, find a nearby hospital's number, and call it to share Priya's condition.

## 5. What the app remembers

Priya's saved details stay on her phone when she closes and opens Zephyr again.

Sample data:
- Name: Priya
- Age: 18
- Weight: 55
- Height: 152
- Health condition: asthma
- Phone number: 9807542367
- Emergency contact: 9876589076
- Local doctor's contact: 7890765362

## 6. Checks

**Check 1: Save and view Priya's emergency info on one screen**
- Start: Open the app with no saved information.
- Do: Enter name Priya, age 18, health condition asthma, weight 55, height 152, phone number 9807542367, emergency contact 9876589076, and local doctor's contact 7890765362, then tap Save.
- See: All entered details (Priya, 18, asthma, 55, 152, 9807542367, 9876589076, 7890765362) appear together on one screen.

**Check 2: Call Priya's emergency contact**
- Start: Open the app with no saved information. Save Priya's details with emergency contact 9876589076.
- Do: Tap the Call Emergency Contact button.
- See: The phone's calling screen opens with the number 9876589076 ready to call.

**Check 3: Find nearby hospitals on Google Maps**
- Start: Open the app with no saved information.
- Do: Tap Find Nearby Hospitals.
- See: Google Maps opens showing nearby hospitals.

**Check 4: Empty emergency contact is not saved**
- Start: Open the app with no saved information.
- Do: Enter Priya's details (name Priya, age 18, health condition asthma, weight 55, height 152, phone number 9807542367, local doctor's contact 7890765362) but leave the emergency contact box empty, then tap Save.
- See: A clear message says the emergency contact is required, and the incomplete information is not saved.

## 7. Edge cases

- If the emergency contact box (or another required box) is empty when Save is tapped, Zephyr shows a clear error message saying it is required and does not save incomplete information.
- If age, weight, or height is 0 or has letters instead of numbers, Zephyr shows a clear error message and does not save incorrect information.

## 8. Look and feel

Safe, simple, empowering.

## 9. Not doing

- No login and no server.
- Will not share Priya's personal info with other users or leak data (saves on one phone only).
- Will not track Priya's live location.
- Will not pull live hospital lists inside Zephyr (opens Google Maps instead).

## 10. Later

- Privacy protection (require a PIN or fingerprint to access personal info).
- Delete personal information permanently.
- Emergency SOS button to quickly alert emergency contacts.
- Edit personal information (phone number, address, emergency contact).
- Report misuse of personal information in the app.
- Share live location with a trusted contact.
- Show hospital directions inside the app.
- Multiple emergency contacts.
- Misuse report history and data access history.
