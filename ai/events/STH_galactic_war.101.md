# An audiance with the House of T'Kuvma

- **Type:** Event
- **ID:** `STH_galactic_war.101`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.101](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** An audiance with the House of T'Kuvma (text key `STH_galactic_war.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Greetings my Chancellor, I am T'Kuvma of the House T'Kuvma and I come to you with a request on behalf of my house. The House of T'Kuvma has fallen from power and I seek to return us to our former position of strength, I set out to seek the ship of my ancestors, the Ship of the Dead.

With this ship I promise great things for the Empire and for T'Kuvma.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned leader where:**
    - Leader flag *"tkuvmaLeader"* is set
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"tkuvmaLeader"* is set
    - Remember this globally as target *"tkuvmaLeader"*
- **Otherwise:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:KlingonSpecies
    - Name: T'Kuvma
    - Gender: Male
    - +30 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Beacon of Kahless
      - Trait: Stubborn
      - Trait: Squadron Leader
      - Trait: House of T'kuvma
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"tkuvmaLeader"*
      - Kdf Hero Recruit Message: **yes**
      - Change Leader Portrait: Chartkuvma
  - **The newly created leader:**
    - Remember this globally as target *"tkuvmaLeader"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: QonosSystemHurq
  - Set Carrier Flag: Ship Of The Dead Resting Place
  - Remember this as target *"ship_of_the_dead_resting_place"*

## Options (3)

1. Go recover your relic.
2. Waste someone elses time.
3. Go recover your relic.

## Option 1 of 3: Go recover your relic.

Button text key: `STH_galactic_war.101.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Claim the Sarcophagus Ship
  - Location: Event Target:Ship Of The Dead Resting Place
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"tkuvmaLeader"* is set
  - Gain trait: **Beacon of Kahless**

## Option 2 of 3: Waste someone elses time.

Button text key: `STH_galactic_war.101.b`

## Option 3 of 3: Go recover your relic.

Button text key: `STH_galactic_war.101.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"tkuvmaLeader"* is set
  - Gain trait: **Beacon of Kahless**
- **Pick a random owned ship:**
  - **Where:**
    - The leader exists
    - Ship class is **Military Ship**
  - Trigger event [STH_galactic_war.131](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) after 30 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)

## Triggered By (1)

Events that fire this event:

- [`STH_galactic_war.100`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.100.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`) - from option 3

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [An audiance with the House of T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.101.md) (`STH_galactic_war.101`) <- **this event**

## Flags set by this event

`tkuvmaLeader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
