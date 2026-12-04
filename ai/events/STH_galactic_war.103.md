# The House of T'Kuvma

- **Type:** Event
- **ID:** `STH_galactic_war.103`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.103](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** The House of T'Kuvma (text key `STH_galactic_war.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

My Chancellor, I have recovered the ship of my ancestors and now I know my true purpose. For two long we have lost what it truly means to be Klingon as our neighbours claims worlds that should be ours and our warriors grow fat and dull fighting amongst themselves.

We have strayed from the path that Kahless set out for us and lost what it is to Remain Klingon, grant me your bless to go forth and light the beacon and unite the houses in glorious combat against a common foe.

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
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Light Of Kahless
  - Remember this globally as target *"light_of_kahless"*

## Options (4)

1. Bring honour to the Empire.
2. Bring honour to the Empire.
3. Bring honour to the Empire.
4. Kill the heretic.

## Option 1 of 4: Bring honour to the Empire.

Button text key: `STH_galactic_war.103.a`

### Shows if

The option is only shown if:

- Is player-controlled
- **Any System:**
  - Star flag *"binary_stars"* is set
  - Has Access Fleet: Event Target:Klingon Empire

### Effects

- **Enable special project:**
  - Name: Light the Beacon
  - Location: Event Target:Light Of Kahless

## Option 2 of 4: Bring honour to the Empire.

Button text key: `STH_galactic_war.103.a`

### Shows if

The option is only shown if:

- Is player-controlled
- **None of the following:**
  - **Any System:**
    - Star flag *"binary_stars"* is set
    - Has Access Fleet: Event Target:Klingon Empire

### Effects

- Trigger event [STH_galactic_war.107](https://www.stnewhorizons.org/ai/events/STH_galactic_war.107.md) after 25 days

### Triggers events

- [`STH_galactic_war.107`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.107.md)

## Option 3 of 4: Bring honour to the Empire.

Button text key: `STH_galactic_war.103.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Trigger event [STH_galactic_war.107](https://www.stnewhorizons.org/ai/events/STH_galactic_war.107.md) after 25 days

### Triggers events

- [`STH_galactic_war.107`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.107.md)

## Option 4 of 4: Kill the heretic.

Button text key: `STH_galactic_war.103.b`

### Effects

- Small Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_galactic_war.104](https://www.stnewhorizons.org/ai/events/STH_galactic_war.104.md)
    - **30:**
      - Trigger event [STH_galactic_war.106](https://www.stnewhorizons.org/ai/events/STH_galactic_war.106.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0.1`

### Triggers events

- [T'Kuvma Rebels](https://www.stnewhorizons.org/ai/events/STH_galactic_war.104.md) (`STH_galactic_war.104`)
- [T'Kuvma Executed](https://www.stnewhorizons.org/ai/events/STH_galactic_war.106.md) (`STH_galactic_war.106`)

## Triggers (3)

Events this event fires:

- [T'Kuvma Rebels](https://www.stnewhorizons.org/ai/events/STH_galactic_war.104.md) (`STH_galactic_war.104`) - from option 4
- [T'Kuvma Executed](https://www.stnewhorizons.org/ai/events/STH_galactic_war.106.md) (`STH_galactic_war.106`) - from option 4
- [`STH_galactic_war.107`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.107.md) - from option 2, option 3

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.108.md) (`STH_galactic_war.108`)
- depth 4: [`STH_galactic_war.107`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.107.md)
- depth 5: [The House of T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.103.md) (`STH_galactic_war.103`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
