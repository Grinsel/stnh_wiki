# High Council Meeting

- **Type:** Event
- **ID:** `STH_redemption.4`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.4](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** High Council Meeting (text key `STH_redemption.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Qapla' it is with great concern I must report that my health continues to deteriorate, the greatest doctors within the Empire feel my passage to Sto-vo-kor rapidly approaches.

I speak now grave words for I fear that treachery runs deep within the Empire and I will be reaching out to our allies in the Federation to play a part in the Arbiter of Succession ritual for I can no longer trust the warriors within these halls.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"kmpecLeader"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:KlingonSpecies
    - Name: K'Mpec
    - Gender: Male
    - +67 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Army Veteran
      - Trait: House of K'mpec
      - Trait: Mystery Illness
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"kmpecLeader"*
      - Kdf Hero Recruit Message: **yes**
      - Set leader flag *"leader_klingon_house_kmpec"*
      - Set leader flag *"leader_klingon_house_selected"*
      - Remember this globally as target *"kmpecLeader"*
      - Change Leader Portrait: CharKmpec
  - Set country flag *"kmpec_spawned"*
  - *Log: "Kmpec Spawned"*
- **Otherwise:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"kmpecLeader"* is set
    - Remember this globally as target *"kmpecLeader"*
- Assign leader: Target "kmpecLeader"
- **Target "kmpecLeader":**
  - Set leader flag *"redemption_dying_leader"*
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
  - **The planet:**
    - Set Carrier Flag: Kdf Conference Location
  - Remember this as target *"conference_location"*

## Options (3)

1. Qapla'.
2. Qapla'.
3. No

## Option 1 of 3: Qapla'.

Button text key: `STH_redemption.4.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Political Conference
  - Location: Event Target:Conference Location
- **If the following is true:**
  - **For any owned leader where:**
    - Leader Class: Legendary Leader
- **Then do:**
  - **Enable special project:**
    - Name: Political Conference
    - Location: Event Target:Conference Location

## Option 2 of 3: Qapla'.

Button text key: `STH_redemption.4.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_redemption.5](https://www.stnewhorizons.org/ai/events/STH_redemption.5.md) after 3 days

### Triggers events

- [Inbound Message from the Klingon Ambassador](https://www.stnewhorizons.org/ai/events/STH_redemption.5.md) (`STH_redemption.5`)

## Option 3 of 3: No

Button text key: `NO`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Apply opinion modifier *"opinion_insult"* towards ROOT

## Triggered By (1)

Events that fire this event:

- [A meeting with Sela](https://www.stnewhorizons.org/ai/events/STH_redemption.3.md) (`STH_redemption.3`) - via option 1 "We will support this plan."

## Triggers (1)

Events this event fires:

- [Inbound Message from the Klingon Ambassador](https://www.stnewhorizons.org/ai/events/STH_redemption.5.md) (`STH_redemption.5`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_redemption.1`](https://www.stnewhorizons.org/ai/events/STH_redemption.1.md)
- depth 5: [Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_redemption.2.md) (`STH_redemption.2`)
- depth 6: [A meeting with Sela](https://www.stnewhorizons.org/ai/events/STH_redemption.3.md) (`STH_redemption.3`)
- depth 7: [High Council Meeting](https://www.stnewhorizons.org/ai/events/STH_redemption.4.md) (`STH_redemption.4`) <- **this event**

## Flags set by this event

`kmpec_spawned`, `kmpecLeader`, `leader_klingon_house_kmpec`, `leader_klingon_house_selected`, `redemption_dying_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
