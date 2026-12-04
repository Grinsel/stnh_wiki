# The Klingon Civil War

- **Type:** Event
- **ID:** `STH_redemption.80`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.80](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.80)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** The Klingon Civil War (text key `STH_redemption.80.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingon_ship` ([image](https://www.stnewhorizons.org/pictures/klingon.webp))
- **Source file:** `STH_redemption_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Reports are coming in from our listening posts monitoring activity within the Klingon Empire, it appears that as predicted and feared the tensions between the Klingon Houses have resulted in a full-scale Civil War.

No doubt the outcome will have far reaching effects on the state of the quadrant.

**Condition** (this text is used if):

- Country flag *"united_federation_of_planets"* is set

## Description variant 2 of 2

It appears the time has finally arrived, our sensor posts have picked up the opening volleys in an attack by the Rebel Houses.

It appears this frustrating waiting is now finally over and the real battles can begin, now we fight like real Klingons!

**Condition** (this text is used if):

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Situation:**
  - **Where:**
    - Is Situation Type: Klingon Civil War.
  - Abort Situation: This

## Options (2)

1. Qapla'.
2. Qapla'.

## Option 1 of 2: Qapla'.

Button text key: `STH_redemption.56.a`

### Shows if

The option is only shown if:

- Country flag *"redemption_event_gowron"* is set

### Effects

- Discomendation House Duras: **yes**
- **Pick a random country:**
  - **Where:**
    - Is House Duras: **yes**
  - Remember this as target *"klingon_house_duras_war"*
  - +0.00005 Create Fleet From Naval Cap
  - +0.00005 Create Fleet From Naval Cap
  - Establish Communications No Message: Event Target:Klingon Empire
  - **Add Casus Belli:**
    - Type: Cb Klingon Civil War Rebel
    - Who: Event Target:Klingon Empire
    - `days = 360`
  - **Declare War:**
    - **Target:** event_target:klingon_empire
    - Attacker War Goal: Wg Klingon Civil War Rebel
    - Name: The Klingon Civil War
  - **Every Relation:**
    - **Where:**
      - **Any one of:**
        - **Has Relation Flag:**
          - Who: Prev
          - Flag: HouseAlliance
        - **Has Opinion Modifier:**
          - Who: Prev
          - Modifier: Allied Houses
    - Join War: Event Target:Klingon House Duras War
  - **Every Relation:**
    - **Where:**
      - Is Disloyal Great House Country: **yes**
      - **None of these:**
        - Is House Gowron: **yes**
        - Is House Mogh: **yes**
    - Join War: Prev
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_redemption.81](https://www.stnewhorizons.org/ai/events/STH_redemption.81.md) after 1 days

### Triggers events

- [The Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.81.md) (`STH_redemption.81`)

## Option 2 of 2: Qapla'.

Button text key: `STH_redemption.56.a`

### Shows if

The option is only shown if:

- Country flag *"redemption_event_duras"* is set

### Effects

- Discomendation House Gowron: **yes**
- **Pick a random country:**
  - **Where:**
    - Is House Gowron: **yes**
  - Remember this as target *"klingon_house_gowron_war"*
  - +0.00005 Create Fleet From Naval Cap
  - +0.00005 Create Fleet From Naval Cap
  - Establish Communications No Message: Event Target:Klingon Empire
  - **Add Casus Belli:**
    - Type: Cb Klingon Civil War Rebel
    - Who: Event Target:Klingon Empire
    - `days = 360`
  - **Declare War:**
    - **Target:** event_target:klingon_empire
    - Attacker War Goal: Wg Klingon Civil War Rebel
    - Name: The Klingon Civil War
  - **Every Relation:**
    - **Where:**
      - **Any one of:**
        - **Has Relation Flag:**
          - Who: Prev
          - Flag: HouseAlliance
        - **Has Opinion Modifier:**
          - Who: Prev
          - Modifier: Allied Houses
    - Join War: Event Target:Klingon House Gowron War
  - **Every Relation:**
    - **Where:**
      - Is Disloyal Great House Country: **yes**
    - Join War: Prev
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_redemption.81](https://www.stnewhorizons.org/ai/events/STH_redemption.81.md) after 1 days

### Triggers events

- [The Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.81.md) (`STH_redemption.81`)

## Triggers (1)

Events this event fires:

- [The Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.81.md) (`STH_redemption.81`) - from option 1, option 2

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.80.md) (`STH_redemption.80`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.80.md) (`STH_redemption.80`) <- **this event**
- depth 1: [The Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.81.md) (`STH_redemption.81`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
