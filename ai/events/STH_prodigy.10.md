# The Protostar arrives

- **Type:** Event
- **ID:** `STH_prodigy.10`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.10](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** The Protostar arrives (text key `STH_prodigy.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `vaunakat_room` ([image](https://www.stnewhorizons.org/pictures/vaunakat_room.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

\[prodigy_target_country.GetName\] we are the Vau N'Akat Order from the world of Solum, a world that returns to take its vengeance and I am the Diviner... Note that we bring you your destruction at the hands of one of your vessels of peace.

Prepare for the revenge of the Vau N'Akat.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"vau_nakat_order"* is set
  - **Pick a random owned leader:**
    - Remember this as target *"vau_nakat_order_leader"*
- Remember this as target *"prodigy_target_country"*

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_prodigy.10.a`

### Effects

- Set country flag *"fallen_empire_target"* (600 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"vau_nakat_order"* is set
  - Stnh Make Awakened Giant: **yes**
  - Gain Minerals +20000, Energy Credits +5000, Influence +1000
  - Apply opinion modifier *"opinion_refused_fallen_empire_demand"* towards Target "prodigy target country"
  - Trigger event [fallen_empires.13](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md)
  - **If the following is true:**
    - **For any country where:**
      - Is a normal country
      - Relative power: \[{"who":"root"},{"category":"fleet"},{"value":{"\>=":"superior"}}\]
  - **Then do:**
    - Trigger event [fallen_empires.13](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md)
  - **Add Casus Belli:**
    - Type: Cb Fe Punishment
    - Who: Event Target:Prodigy Target Country
    - `days = 600`
  - **For every country:**
    - **Where:**
      - Is a normal country OR Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
      - **Not:** Has communications with The root scope
    - Establish Communications No Message: Root
    - **The root scope:**
      - Remember this as target *"contact_empire"*
    - Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md)
- **For every owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - Is Hero Ship: **no**
    - **None of these:**
      - Ship size is **Deep Space Station**
      - Ship size is **Nor-Class Station**
  - **Randomly choose one of:**
    - **60:**
    - **40:**
      - **The leader:**
        - Unassign leader
      - Transfer ownership to: Target "vau nakat order"
- Trigger event [STH_prodigy.11](https://www.stnewhorizons.org/ai/events/STH_prodigy.11.md) after 2 days

### Triggers events

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- [OK](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md) (`fallen_empires.13`)
- [Fleets compromised by the Construct](https://www.stnewhorizons.org/ai/events/STH_prodigy.11.md) (`STH_prodigy.11`)

### Flags set

`fallen_empire_target`

## Triggered By (1)

Events that fire this event:

- [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`) - via option 1 "Understood."

## Triggers (3)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`) - from option 1
- [OK](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md) (`fallen_empires.13`) - from option 1
- [Fleets compromised by the Construct](https://www.stnewhorizons.org/ai/events/STH_prodigy.11.md) (`STH_prodigy.11`) - from option 1

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`) <- **this event**

## Flags set by this event

`fallen_empire_target`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
