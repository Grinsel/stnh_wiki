# Warring Houses

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.168`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.168](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.168)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Warring Houses (text key `STH_klingon_mechanics.168.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[From.GetName\] and \[FromFrom.GetName\] have declared a formal tlhaS as both sides seek to reclaim their honour following a number of grievances against the other.

Both houses have appealed to their allies within the \[Root.Owner.GetName\] to bolster their ranks.

## Description variant 2 of 2

The \[From.GetName\] and \[FromFrom.GetName\] have declared a formal tlhaS as both sides seek to reclaim their honour following a number of grievances against the other.

Both houses have appealed to their allies within the \[Root.Owner.GetName\] to bolster their ranks. Rumours circulate that \[Root.Owner.GetRulerTitle\] \[Root.Owner.GetRulerName\] may use \[Root.Owner.Leader.GetHerHis\] position to give unfair advantage to the \[FromFrom.GetName\], a move sure to draw condemnation from unaffiliated houses.

## Trigger Conditions

The event can only fire if:

- The source exists
- The source's source exists
- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The root scope -> The leader exists
  - **The source:**
    - **The leader:**
      - Is the same as The root scope -> The leader
- **Then do:**
  - **The source:**
    - Remember this as target *"rulerHouse"*
- **Otherwise, if:**
  - The root scope -> The leader exists
  - **The source's source:**
    - **The leader:**
      - Is the same as The root scope -> The leader
- **Then do:**
  - **The source's source:**
    - Remember this as target *"rulerHouse"*

## Options (4)

1. Let them fight. QaQ ghob!
2. Enough! This is a waste of resources.
3. The \[FromFrom.GetName\] will prevail without the Imperial fleet.
4. The \[FromFrom.GetName\] will use all its might...

## Option 1 of 4: Let them fight. QaQ ghob!

Button text key: `STH_klingon_mechanics.168.a`

**Tooltip:** *The \[From.GetName\] declares war on the \[FromFrom.GetName\], using the House Feud casus belli.* (key `STH_klingon_mechanics.168.a.tooltip`)

### Requires

The option can only be picked if:

- **None of these:**
  - **The source:**
    - **The leader:**
      - Is the same as The root scope -> The leader
  - **The source's source:**
    - **The leader:**
      - Is the same as The root scope -> The leader

### Shows if

The option is only shown if:

- **None of these:**
  - **The source:**
    - **The leader:**
      - Is the same as The root scope -> The leader
  - **The source's source:**
    - **The leader:**
      - Is the same as The root scope -> The leader

### Effects

- ***Behind the scenes:***
  - Set country flag *"klingon_empire_neutral"*
  - **The source:**
    - Establish Communications No Message: Root.Fromfrom
    - **Add Casus Belli:**
      - Type: Cb House Feud
      - Who: Root.Fromfrom
      - `days = 360`
    - **Declare War:**
      - **Target:** root.fromfrom
      - Attacker War Goal: Wg House Feud
    - **Every Relation:**
      - **Where:**
        - **Any one of:**
          - **Has Relation Flag:**
            - Who: Prev
            - Flag: HouseAlliance
          - **Has Opinion Modifier:**
            - Who: Prev
            - Modifier: Allied Houses
      - Join War: Prev
  - **The source's source:**
    - **Add Casus Belli:**
      - Type: Cb House Feud
      - Who: Root.From
      - `days = 360`
    - **Every Relation:**
      - **Where:**
        - **Any one of:**
          - **Has Relation Flag:**
            - Who: Prev
            - Flag: HouseAlliance
          - **Has Opinion Modifier:**
            - Who: Prev
            - Modifier: Allied Houses
      - Join War: Prev

### Flags set

`klingon_empire_neutral`

## Option 2 of 4: Enough! This is a waste of resources.

Button text key: `STH_klingon_mechanics.168.b`

### Requires

The option can only be picked if:

- **None of these:**
  - **The source:**
    - **The leader:**
      - Is the same as The root scope -> The leader
  - **The source's source:**
    - **The leader:**
      - Is the same as The root scope -> The leader
- **The root scope:**
  - Has Influence: Amount: at least 200

### Shows if

The option is only shown if:

- **None of these:**
  - **The source:**
    - **The leader:**
      - Is the same as The root scope -> The leader
  - **The source's source:**
    - **The leader:**
      - Is the same as The root scope -> The leader

### Effects

- **The root scope:**
  - Huge Fixed Influence Cost: **yes**

## Option 3 of 4: The \[FromFrom.GetName\] will prevail without the Imperial fleet.

Button text key: `STH_klingon_mechanics.168.c`

### Requires

The option can only be picked if:

- **Any one of:**
  - **The source:**
    - **The leader:**
      - Is the same as The root scope -> The leader
  - **The source's source:**
    - **The leader:**
      - Is the same as The root scope -> The leader

### Shows if

The option is only shown if:

- **Any one of:**
  - **The source:**
    - **The leader:**
      - Is the same as The root scope -> The leader
  - **The source's source:**
    - **The leader:**
      - Is the same as The root scope -> The leader

### Effects

- **The source:**
  - Establish Communications No Message: Root.Fromfrom
  - **Add Casus Belli:**
    - Type: Cb House Feud
    - Who: Root.Fromfrom
    - `days = 360`
  - **Declare War:**
    - **Target:** root.fromfrom
    - Attacker War Goal: Wg House Feud
  - **Every Relation:**
    - **Where:**
      - **Any one of:**
        - **Has Relation Flag:**
          - Who: Prev
          - Flag: HouseAlliance
        - **Has Opinion Modifier:**
          - Who: Prev
          - Modifier: Allied Houses
    - Join War: Prev
- **The source's source:**
  - **Add Casus Belli:**
    - Type: Cb House Feud
    - Who: Root.From
    - `days = 360`
  - **Every Relation:**
    - **Where:**
      - **Any one of:**
        - **Has Relation Flag:**
          - Who: Prev
          - Flag: HouseAlliance
        - **Has Opinion Modifier:**
          - Who: Prev
          - Modifier: Allied Houses
    - Join War: Prev

## Option 4 of 4: The \[FromFrom.GetName\] will use all its might...

Button text key: `STH_klingon_mechanics.168.d`

### Requires

The option can only be picked if:

- **Any one of:**
  - **The source:**
    - **The leader:**
      - Is the same as The root scope -> The leader
  - **The source's source:**
    - **The leader:**
      - Is the same as The root scope -> The leader

### Shows if

The option is only shown if:

- **Any one of:**
  - **The source:**
    - **The leader:**
      - Is the same as The root scope -> The leader
  - **The source's source:**
    - **The leader:**
      - Is the same as The root scope -> The leader

### Effects

- **The source:**
  - Establish Communications No Message: Root.Fromfrom
  - **Add Casus Belli:**
    - Type: Cb House Feud
    - Who: Root.Fromfrom
    - `days = 720`
  - **Declare War:**
    - **Target:** root.fromfrom
    - Attacker War Goal: Wg House Feud
  - **If the following is true:**
    - **The source:**
      - **The leader:**
        - Is the same as The root scope -> The leader
  - **Then do:**
    - **Every Relation:**
      - **Where:**
        - **Any one of:**
          - **Has Relation Flag:**
            - Who: Prev
            - Flag: HouseAlliance
          - **Has Opinion Modifier:**
            - Who: Prev
            - Modifier: Allied Houses
      - **Randomly choose one of:**
        - **50:**
          - Join War: Root.From
        - **50:**
    - **Every Relation:**
      - **Where:**
        - **Any one of:**
          - **Has Relation Flag:**
            - Who: Prev
            - Flag: HouseAlliance
          - **Has Opinion Modifier:**
            - Who: Prev
            - Modifier: Allied Houses
      - Join War: Root.Fromfrom
    - **The root scope:**
      - Join War: Root.From
      - **Every Owned Ship:**
        - **Where:**
          - Ship class is **Military Ship**
        - **The fleet:**
          - Remember this as target *"cloneShipTempFleet"*
        - **Pick a random country:**
          - **Where:**
            - Is Great House Country: **yes**
            - Is at war with The root scope
          - Remember this as target *"defectingHouse"*
        - **Randomly choose one of:**
          - **30:**
          - **10:**
            - Remember this as target *"cloneShipTemp"*
            - **Create a new fleet:**
              - Name: \[DefectingHouse.GetName\] Militia
              - **Effect:**
                - Transfer ownership to: Target "defectingHouse"
                - Set Location: Event Target:CloneShipTempFleet
                - CloneShipEffect: **yes**
            - **Target "cloneShipTemp":**
              - Delete Ship: This
  - **Otherwise:**
    - **Every Relation:**
      - **Where:**
        - **Any one of:**
          - **Has Relation Flag:**
            - Who: Prev
            - Flag: HouseAlliance
          - **Has Opinion Modifier:**
            - Who: Prev
            - Modifier: Allied Houses
      - Join War: Root.From
- **The source's source:**
  - **Add Casus Belli:**
    - Type: Cb House Feud
    - Who: Root.From
    - `days = 720`
  - **If the following is true:**
    - **The root scope -> The source's source:**
      - **The leader:**
        - Is the same as The root scope -> The leader
  - **Then do:**
    - **Every Relation:**
      - **Where:**
        - **Any one of:**
          - **Has Relation Flag:**
            - Who: Prev
            - Flag: HouseAlliance
          - **Has Opinion Modifier:**
            - Who: Prev
            - Modifier: Allied Houses
      - **Randomly choose one of:**
        - **50:**
          - Join War: Root.Fromfrom
        - **50:**
    - **Every Relation:**
      - **Where:**
        - **Any one of:**
          - **Has Relation Flag:**
            - Who: Prev
            - Flag: HouseFeud
          - **Has Opinion Modifier:**
            - Who: Prev
            - Modifier: Feuding Houses
      - Join War: Root.From
    - **The root scope:**
      - Join War: Root.Fromfrom
      - **Every Owned Ship:**
        - **Where:**
          - Ship class is **Military Ship**
        - **The fleet:**
          - Remember this as target *"cloneShipTempFleet"*
        - **Pick a random country:**
          - **Where:**
            - Is Great House Country: **yes**
            - Is at war with The root scope
          - Remember this as target *"defectingHouse"*
        - **Randomly choose one of:**
          - **30:**
          - **10:**
            - Remember this as target *"cloneShipTemp"*
            - **Create a new fleet:**
              - Name: \[DefectingHouse.GetName\] Militia
              - **Effect:**
                - Transfer ownership to: Target "defectingHouse"
                - Set Location: Event Target:CloneShipTempFleet
                - CloneShipEffect: **yes**
            - **Target "cloneShipTemp":**
              - Delete Ship: This
  - **Otherwise:**
    - **Every Relation:**
      - **Where:**
        - **Any one of:**
          - **Has Relation Flag:**
            - Who: Prev
            - Flag: HouseAlliance
          - **Has Opinion Modifier:**
            - Who: Prev
            - Modifier: Allied Houses
      - Join War: Root.Fromfrom

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics_new.167`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.167.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.167`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.167.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.167`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.167.md)
- depth 1: [Warring Houses](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.168.md) (`STH_klingon_mechanics_new.168`) <- **this event**

## Flags set by this event

`klingon_empire_neutral`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
