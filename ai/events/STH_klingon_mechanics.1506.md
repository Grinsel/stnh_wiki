# Promote to Great House

- **Type:** Event
- **ID:** `STH_klingon_mechanics.1506`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1506](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.1506)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** Promote to Great House (text key `STH_klingon_mechanics.1506.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

The arrangements are in place to raise the status of \[FROM.GetName\] from Noble House to one of the ruling Great Houses, despite many of within the High Council voicing their objections to the plans.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Is independent
- **None of these:**
  - Country flag *"federation_integration_kdf_great_houses_integrate"* is set
  - Country flag *"federation_integration_kdf_great_houses_pirate"* is set

## Options (2)

1. Promote to Great House.
2. Back.

## Option 1 of 2: Promote to Great House.

Button text key: `STH_klingon_mechanics.1506.a`

### Effects

- Set country flag *"noble_house_promotion_cooldown"* (3600 days)
- **If the following is true:**
  - Country flag *"promote_kruge"* is set
- **Then do:**
  - Great House Kruge Effect: **yes**
- **If the following is true:**
  - Country flag *"promote_mowga"* is set
- **Then do:**
  - Great House Mowga Effect: **yes**
- **If the following is true:**
  - Country flag *"promote_dgor"* is set
- **Then do:**
  - Great House Dgor Effect: **yes**
- **If the following is true:**
  - Country flag *"promote_tkuvma"* is set
- **Then do:**
  - Great House Tkuvma Effect: **yes**
- **If the following is true:**
  - Country flag *"promote_kmpec"* is set
- **Then do:**
  - Great House Kmpec Effect: **yes**
- **If the following is true:**
  - Country flag *"promote_gorkon"* is set
- **Then do:**
  - Great House Gorkon Effect: **yes**
- **If the following is true:**
  - Country flag *"promote_vrag"* is set
- **Then do:**
  - Great House Vrag Effect: **yes**
- **If the following is true:**
  - Country flag *"promote_ktohmaag"* is set
- **Then do:**
  - Great House Ktohmaag Effect: **yes**
- **If the following is true:**
  - Country flag *"promote_palkar"* is set
- **Then do:**
  - Great House Palkar Effect: **yes**
- **If the following is true:**
  - Country flag *"promote_noggra"* is set
- **Then do:**
  - Great House Noggra Effect: **yes**
- **If the following is true:**
  - Country flag *"promote_targesh"* is set
- **Then do:**
  - Great House Targesh Effect: **yes**
- **Every Subject:**
  - **Where:**
    - **Not:** Country flag *"klingon_ruling_house"* is set
    - Country type is **Great House**
  - **Randomly choose one of:**
    - **60:**
      - Apply opinion modifier *"opinion_house_promotion_bad"* towards Target "klingon empire"
      - **Random Agreement:**
        - **Where:**
          - **The owner:**
            - Is the same as Target "klingon empire"
          - **Target:**
            - Is the same as The root scope
        - -50 Add Loyalty
    - **40:**
  - **If the following is true:**
    - **Not:** Is the same as Target "new noble house"
  - **Then do:**
    - **Randomly choose one of:**
      - **30:**
        - Apply opinion modifier *"opinion_house_disloyalty"* towards Target "new noble house"
      - **70:**

### Flags set

`noble_house_promotion_cooldown`

## Option 2 of 2: Back.

Button text key: `STH_klingon_mechanics.1504.z`

### Effects

- **If the following is true:**
  - Country flag *"promote_kruge"* is set
- **Then do:**
  - Remove country flag *"promote_kruge"*
- **If the following is true:**
  - Country flag *"promote_mowga"* is set
- **Then do:**
  - Remove country flag *"promote_mowga"*
- **If the following is true:**
  - Country flag *"promote_dgor"* is set
- **Then do:**
  - Remove country flag *"promote_dgor"*
- **If the following is true:**
  - Country flag *"promote_tkuvma"* is set
- **Then do:**
  - Remove country flag *"promote_tkuvma"*
- **If the following is true:**
  - Country flag *"promote_kmpec"* is set
- **Then do:**
  - Remove country flag *"promote_kmpec"*
- **If the following is true:**
  - Country flag *"promote_gorkon"* is set
- **Then do:**
  - Remove country flag *"promote_gorkon"*
- **If the following is true:**
  - Country flag *"promote_vrag"* is set
- **Then do:**
  - Remove country flag *"promote_vrag"*
- **If the following is true:**
  - Country flag *"promote_ktohmaag"* is set
- **Then do:**
  - Remove country flag *"promote_ktohmaag"*
- **If the following is true:**
  - Country flag *"promote_palkar"* is set
- **Then do:**
  - Remove country flag *"promote_palkar"*
- **If the following is true:**
  - Country flag *"promote_noggra"* is set
- **Then do:**
  - Remove country flag *"promote_noggra"*
- **If the following is true:**
  - Country flag *"promote_targesh"* is set
- **Then do:**
  - Remove country flag *"promote_targesh"*
- Trigger event [STH_klingon_mechanics.1010](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md)

### Triggers events

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)

## Triggered By (1)

Events that fire this event:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1505.md) (`STH_klingon_mechanics.1505`) - via option 1 "Promote House D'Ghor.", option 2 "Promote House Mowga.", option 3 "Promote House T'Kuvma.", option 4 "Promote House Gorkon.", option 5 "Promote House K'Mpec.", option 6 "Promote House Vrag.", option 7 "Promote House Targesh.", option 8 "Promote House K'Toh-maag.", option 9 "Promote House Palkar.", option 10 "Promote House Noggra.", option 11 "Promote House Kruge."

## Triggers (1)

Events this event fires:

- [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`) - from option 2

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1601.md) (`STH_klingon_mechanics.1601`)
- depth 1: [The Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1600.md) (`STH_klingon_mechanics.1600`)
- depth 2: [Klingon High Council](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1010.md) (`STH_klingon_mechanics.1010`)
- depth 3: [Promote to Great House](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.1506.md) (`STH_klingon_mechanics.1506`) <- **this event**

## Flags set by this event

`noble_house_promotion_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
