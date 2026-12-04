# STH_klingon_mechanics.151

- **Type:** Event
- **ID:** `STH_klingon_mechanics.151`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.151](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.151)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- The owner exists
- **The owner:**
  - Has valid civic: **Great Houses**
- Is Great House Country: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Get Kdf Gh Country:**
  - **Target:** house_country
- **Pick a random country:**
  - **Where:**
    - Country flag *"new_great_house"* is set
  - Remember this as target *"new_great_house"*
- **If the following is true:**
  - **Target "house country":**
    - **None of the following:**
      - **Any Owned Megastructure:**
        - Is Megastructure Type: The Great Houses of the Klingon Empire
  - **The root scope -> The owner:**
    - **For any system within borders where:**
      - Star flag *"great_houseOwner:@Root"* is set
- **Then do:**
  - **If the following is true:**
    - **The owner:**
      - Is House Mrek: **yes**
  - **Then do:**
    - Trigger event [STH_klingon_houses.101](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.101.md)
  - **If the following is true:**
    - **The owner:**
      - Is House Mogh: **yes**
  - **Then do:**
    - Trigger event [STH_klingon_houses.102](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.102.md)
  - **If the following is true:**
    - **The owner:**
      - Is House Duras: **yes**
  - **Then do:**
    - Trigger event [STH_klingon_houses.103](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.103.md)
  - **If the following is true:**
    - **The owner:**
      - Is House Martok: **yes**
  - **Then do:**
    - Trigger event [STH_klingon_houses.104](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.104.md)
  - **If the following is true:**
    - **The owner:**
      - Is House Antaak: **yes**
  - **Then do:**
    - Trigger event [STH_klingon_houses.105](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.105.md)
  - **If the following is true:**
    - **The owner:**
      - Is House Kor: **yes**
  - **Then do:**
    - Trigger event [STH_klingon_houses.106](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.106.md)
  - **If the following is true:**
    - **The owner:**
      - Is House Konjah: **yes**
  - **Then do:**
    - Trigger event [STH_klingon_houses.107](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.107.md)
  - **If the following is true:**
    - **The owner:**
      - Is House Mokai: **yes**
  - **Then do:**
    - Trigger event [STH_klingon_houses.108](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.108.md)
  - **If the following is true:**
    - **The owner:**
      - Is House Gowron: **yes**
  - **Then do:**
    - Trigger event [STH_klingon_houses.109](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.109.md)
  - **If the following is true:**
    - **The owner:**
      - Is House Kang: **yes**
  - **Then do:**
    - Trigger event [STH_klingon_houses.110](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.110.md)
  - **If the following is true:**
    - **The owner:**
      - Is House Koloth: **yes**
  - **Then do:**
    - Trigger event [STH_klingon_houses.111](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.111.md)

## Triggers (11)

Events this event fires:

- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.101.md) (`STH_klingon_houses.101`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.102.md) (`STH_klingon_houses.102`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.103.md) (`STH_klingon_houses.103`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.104.md) (`STH_klingon_houses.104`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.105.md) (`STH_klingon_houses.105`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.106.md) (`STH_klingon_houses.106`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.107.md) (`STH_klingon_houses.107`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.108.md) (`STH_klingon_houses.108`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.109.md) (`STH_klingon_houses.109`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.110.md) (`STH_klingon_houses.110`) - from the event's own effects (not a specific option)
- [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.111.md) (`STH_klingon_houses.111`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [`STH_klingon_mechanics.151`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.151.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics.151`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.151.md) <- **this event**
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.101.md) (`STH_klingon_houses.101`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.102.md) (`STH_klingon_houses.102`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.103.md) (`STH_klingon_houses.103`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.104.md) (`STH_klingon_houses.104`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.105.md) (`STH_klingon_houses.105`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.106.md) (`STH_klingon_houses.106`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.107.md) (`STH_klingon_houses.107`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.108.md) (`STH_klingon_houses.108`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.109.md) (`STH_klingon_houses.109`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.110.md) (`STH_klingon_houses.110`)
- depth 1: [The Klingon Great Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.111.md) (`STH_klingon_houses.111`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
