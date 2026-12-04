# Incoming hail from the Enterprise

- **Type:** Event
- **ID:** `STH_federation_story.912`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.912](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.912)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Incoming hail from the Enterprise (text key `STH_federation_story.912.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Greetings, I am Lt. Pavel Andreievich Chekov from the USS Enterprise, my appreciation for coming to our aid. My ship was engaged in battle with Khan when one of their experimental torpedoes detinated wretching the Enterprise through time and across space. I volunteered to remain onboard whilst my Captain got the crew to safety. It wasnt until after I realised that in the ship had been duplicated.

You have stopped a very dangerous man from being set free on your galaxy... It does seem however that I am without a way home, I am Starfleet officer and pledge my service and this ship to your Starfleet. There is also the option to decomission the Enterprise and reverse engineer its hull frame.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Pavel Andreievich Chekov
  - +19 Set Age
  - +3 Skill
  - Gender: Male
  - **Traits:**
    - Trait: Wizkid
- **The newly created leader:**
  - Set leader flag *"pavel_chekov_alt"*
  - Change Leader Portrait: CharChekov Alt
  - Remember this as target *"paval_chekov"*

## Options (6)

1. What happened to you and your ship?
2. What will you do next?
3. What if we reverse engineer the Enterprise?
4. What if we keep this Enterprise?
5. Reverse engineer the Enterprise.
6. Keep the Enterprise.

## Option 1 of 6: What happened to you and your ship?

Button text key: `STH_federation_story.912.a`

### Effects

- **Response text:** We were pulled across time and space by a substance we call Red Matter.
- *Dialog only - no gameplay effects*

## Option 2 of 6: What will you do next?

Button text key: `STH_federation_story.912.b`

### Effects

- **Response text:** I have no way to return home and I am a Starfleet officer, I pledge myself to continue my service.
- *Dialog only - no gameplay effects*

## Option 3 of 6: What if we reverse engineer the Enterprise?

Button text key: `STH_federation_story.912.c`

### Effects

- **Response text:** We would lose a powerful ship and future versions built would not have the same powerful weapons as the ship before us now. But we will be able to retrofit our existing Constitution Class to use this new space frame.
- *Dialog only - no gameplay effects*

## Option 4 of 6: What if we keep this Enterprise?

Button text key: `STH_federation_story.912.d`

### Effects

- **Response text:** We would gain a very powerful new ship into our fleet, but we would not be able to build more or replace it if lost.
- *Dialog only - no gameplay effects*

## Option 5 of 6: Reverse engineer the Enterprise.

Button text key: `STH_federation_story.912.e`

### Effects

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"kelvin_enterprise"* is set
  - Delete Ship: This
- Add Research Option: Alternate Universe Constitution Class
- **Add Tech Progress:**
  - Tech: Alternate Universe Constitution Class
  - +0.45 Progress

## Option 6 of 6: Keep the Enterprise.

Button text key: `STH_federation_story.912.f`

### Effects

- **If the following is true:**
  - **Not:** Country flag *"captured_the_enterprise"* is set
- **Then do:**
  - Create Kelvin Enterprise Fleet: **yes**
  - **The newly created fleet:**
    - Set fleet flag *"kelvin_enterprise_fleet"*
    - Set Location: Event Target:Federation Augment Invasion
    - Transfer ownership to: Target "federation wok"
    - Transfer control to: Target "federation wok"

### Flags set

`kelvin_enterprise_fleet`

## Triggered By (1)

Events that fire this event:

- [USS Vengeance Defeated](https://www.stnewhorizons.org/ai/events/STH_federation_story.910.md) (`STH_federation_story.910`) - via option 1 "Contact the Enterprise, time for answers."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [USS Vengeance Defeated](https://www.stnewhorizons.org/ai/events/STH_federation_story.910.md) (`STH_federation_story.910`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [USS Vengeance Defeated](https://www.stnewhorizons.org/ai/events/STH_federation_story.910.md) (`STH_federation_story.910`)
- depth 1: [Incoming hail from the Enterprise](https://www.stnewhorizons.org/ai/events/STH_federation_story.912.md) (`STH_federation_story.912`) <- **this event**

## Flags set by this event

`kelvin_enterprise_fleet`, `pavel_chekov_alt`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
