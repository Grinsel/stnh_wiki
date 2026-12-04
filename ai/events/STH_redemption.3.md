# A meeting with Sela

- **Type:** Event
- **ID:** `STH_redemption.3`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.3](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** A meeting with Sela (text key `STH_redemption.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Greetings Praetor \[Root.GetLeaderName\], my name is Commander Sela and I have been working on fostering a relationship with the leadership of one of the Great Houses within the Klingon Empire my source has revealed that the relationship between the Klingon Empire and the Federation is continuing to grow at an alarming pace since they signed the treaty at Khitomer.

My contact within the House of Duras is ready to make a bid for the leadership of the Empire, but they will need our support and a little help ensuring the current leader of the High Council meets an 'unfortunate' end...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"sela"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:RomulanSpecies
    - Name: Sela
    - Gender: Female
    - +24 Set Age
    - +4 Skill
    - Randomize Traits: **no**
    - Custom Description: The half-Human, half-Romulan commander in the Imperial Navy was an extremely important figure in the Empire's covert attempts to destabilize both the Federation and the Klingon Empire.
    - Background Ethic: Xenophobe
    - **Traits:**
      - Trait: Elite Admiral
      - Trait: Aggressive
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"sela"*
      - Rom Hero Recruit Message: **yes**
      - Change Background Job: Intelligence Officer
      - Change Leader Portrait: CharSela
      - Remember this globally as target *"sela_leader"*
  - **The newly created leader:**
    - Remember this globally as target *"sela"*
  - Set country flag *"sela_spawned"*
  - *Log: "Sela Spawned"*

## Options (2)

1. We will support this plan.
2. We will have no part in this plan.

## Option 1 of 2: We will support this plan.

Button text key: `STH_redemption.3.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"kmpecLeader"* is set
    - Gain trait: **Mystery Illness**
  - Trigger event [STH_redemption.4](https://www.stnewhorizons.org/ai/events/STH_redemption.4.md) after 10 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **+10000 priority**

### Triggers events

- [High Council Meeting](https://www.stnewhorizons.org/ai/events/STH_redemption.4.md) (`STH_redemption.4`)

## Option 2 of 2: We will have no part in this plan.

Button text key: `STH_redemption.3.b`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Is player-controlled
    - Set country flag *"redemption_story_arc_romulans_rejected"*

### Flags set

`redemption_story_arc_romulans_rejected`

## Triggered By (1)

Events that fire this event:

- [Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_redemption.2.md) (`STH_redemption.2`) - via option 1 "Agree to the meeting."

## Triggers (1)

Events this event fires:

- [High Council Meeting](https://www.stnewhorizons.org/ai/events/STH_redemption.4.md) (`STH_redemption.4`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_redemption.1`](https://www.stnewhorizons.org/ai/events/STH_redemption.1.md)
- depth 5: [Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_redemption.2.md) (`STH_redemption.2`)
- depth 6: [A meeting with Sela](https://www.stnewhorizons.org/ai/events/STH_redemption.3.md) (`STH_redemption.3`) <- **this event**

## Flags set by this event

`redemption_story_arc_romulans_rejected`, `sela`, `sela_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
