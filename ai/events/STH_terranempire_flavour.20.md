# The Coup

- **Type:** Event
- **ID:** `STH_terranempire_flavour.20`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.20](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Coup (text key `STH_terranempire_flavour.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `STH_emperorAssassination1` ([image](https://www.stnewhorizons.org/pictures/emperorAssassination1.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

Several days ago, a disturbing rumor has reached \[Root.GetRulerTitle\] \[Root.Ruler.GetName\]'s attention - \[Root.GetCaptainTitle\] \[terranContendor.GetName\], an ambitious Imperial Starfleet officer, was secretly gathering loyal supporters and calling in most valuable favors with the ultimate goal of assassinating the \[Root.GetRulerTitle\] and seizing the \[Root.GetName\]'s throne. Since then, the Imperial Guard has been put on high alert and security has tightened all around the Imperial Palace in preparation for the inevitable battle.

Now, with \[terranContendor.GetName\]'s forces starting an assault against the Palace security, it seems that the coup has begun.

As \[terranContendor.GetName\] and \[terranContendor.GetHerHis\] troops are slowly making their way towards the throne room, \[Root.GetRulerTitle\] \[Root.Ruler.GetName\] and \[Root.GetHeirTitle\] \[terranHeir.GetName\], along with their loyal guards, are preparing to face their opponent in combat.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Ruler:**
  - Remember this as target *"terranEmperor"*
- **Heir:**
  - Remember this as target *"terranHeir"*
- **Pick a random owned leader:**
  - **Where:**
    - **The species:**
      - Species class is **Humanoid**
    - Is Stnh Commander: OR Leader Class: Scientist
  - Remember this as target *"terranContendor"*
  - Exile leader as: terranContendor

## Options (2)

1. Protect the \[Root.GetRulerTitle\]!
2. \[Root.Ruler.GetName\]'s reign has lasted long enough.

## Option 1 of 2: Protect the \[Root.GetRulerTitle\]!

Button text key: `STH_terranempire_flavour.20.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - **Modifier:**
        - `factor = 1.25`
        - **Target "terranContendor":**
          - +2 Has Total Skill
      - **Modifier:**
        - `factor = 1.5`
        - **Target "terranContendor":**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 1.75`
        - **Target "terranContendor":**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **Target "terranContendor":**
          - +5 Has Total Skill
      - **Modifier:**
        - `factor = 2.25`
        - **Target "terranContendor":**
          - +6 Has Total Skill
      - **Modifier:**
        - `factor = 2.5`
        - **Target "terranContendor":**
          - +7 Has Total Skill
      - **Modifier:**
        - `factor = 2.75`
        - **Target "terranContendor":**
          - +8 Has Total Skill
      - **Modifier:**
        - `factor = 3`
        - **Target "terranContendor":**
          - +9 Has Total Skill
      - **Modifier:**
        - `factor = 3.25`
        - **Target "terranContendor":**
          - +10 Has Total Skill
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Resilient**
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Expertise: Military Theory**
      - **Modifier:**
        - `add = 10`
        - **Target "terranContendor":**
          - Has trait **Aggressive**
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Cautious**
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Devious**
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Duplicitous**
      - **Modifier:**
        - `add = 20`
        - **Target "terranContendor":**
          - Has trait **Vicious Rottweiler**
      - **Modifier:**
        - `add = 20`
        - **Target "terranContendor":**
          - Has trait **Legendary Admiral**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Nervous**
      - Trigger event [STH_terranempire_flavour.21](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.21.md) after 3 days
    - **50:**
      - **Modifier:**
        - `factor = 1.25`
        - **Target "terranEmperor":**
          - +2 Has Total Skill
      - **Modifier:**
        - `factor = 1.5`
        - **Target "terranEmperor":**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 1.75`
        - **Target "terranEmperor":**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **Target "terranEmperor":**
          - +5 Has Total Skill
      - **Modifier:**
        - `factor = 2.25`
        - **Target "terranEmperor":**
          - +6 Has Total Skill
      - **Modifier:**
        - `factor = 2.5`
        - **Target "terranEmperor":**
          - +7 Has Total Skill
      - **Modifier:**
        - `factor = 2.75`
        - **Target "terranEmperor":**
          - +8 Has Total Skill
      - **Modifier:**
        - `factor = 3`
        - **Target "terranEmperor":**
          - +9 Has Total Skill
      - **Modifier:**
        - `factor = 3.25`
        - **Target "terranEmperor":**
          - +10 Has Total Skill
      - **Modifier:**
        - `add = 10`
        - **Target "terranEmperor":**
          - Has trait **Deep Connections**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Warlike**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **From the Ranks**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Charismatic**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Champion of the People**
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Carefree**
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Lethargic**
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Arrogant**
      - **Modifier:**
        - `add = 2`
        - **Target "terranHeir":**
          - +2 Has Total Skill
      - **Modifier:**
        - `add = 3`
        - **Target "terranHeir":**
          - +3 Has Total Skill
      - **Modifier:**
        - `add = 4`
        - **Target "terranHeir":**
          - +4 Has Total Skill
      - **Modifier:**
        - `add = 5`
        - **Target "terranHeir":**
          - +5 Has Total Skill
      - **Modifier:**
        - `add = 6`
        - **Target "terranHeir":**
          - +6 Has Total Skill
      - **Modifier:**
        - `add = 7`
        - **Target "terranHeir":**
          - +7 Has Total Skill
      - **Modifier:**
        - `add = 8`
        - **Target "terranHeir":**
          - +8 Has Total Skill
      - **Modifier:**
        - `add = 9`
        - **Target "terranHeir":**
          - +9 Has Total Skill
      - **Modifier:**
        - `add = 10`
        - **Target "terranHeir":**
          - +10 Has Total Skill
      - Trigger event [STH_terranempire_flavour.22](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.22.md) after 3 days
    - **15:**
      - **Modifier:**
        - `factor = 1.25`
        - **Target "terranHeir":**
          - +2 Has Total Skill
      - **Modifier:**
        - `factor = 1.5`
        - **Target "terranHeir":**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 1.75`
        - **Target "terranHeir":**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **Target "terranHeir":**
          - +5 Has Total Skill
      - **Modifier:**
        - `factor = 2.25`
        - **Target "terranHeir":**
          - +6 Has Total Skill
      - **Modifier:**
        - `factor = 2.5`
        - **Target "terranHeir":**
          - +7 Has Total Skill
      - **Modifier:**
        - `factor = 2.75`
        - **Target "terranHeir":**
          - +8 Has Total Skill
      - **Modifier:**
        - `factor = 3`
        - **Target "terranHeir":**
          - +9 Has Total Skill
      - **Modifier:**
        - `factor = 3.25`
        - **Target "terranHeir":**
          - +10 Has Total Skill
      - **Modifier:**
        - `add = 5`
        - **Target "terranHeir":**
          - Has trait **Warlike**
      - **Modifier:**
        - `add = 5`
        - **Target "terranHeir":**
          - Has trait **From the Ranks**
      - Trigger event [STH_terranempire_flavour.23](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.23.md) after 3 days
    - **5:**
      - **Modifier:**
        - `add = 15`
        - **Target "terranHeir":**
          - Has trait **Reformer**
      - **Modifier:**
        - `factor = 2`
        - **Target "terranHeir":**
          - Has trait **Charismatic**
      - Trigger event [STH_terranempire_flavour.24](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.24.md) after 3 days

### Triggers events

- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.21.md) (`STH_terranempire_flavour.21`)
- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.22.md) (`STH_terranempire_flavour.22`)
- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.23.md) (`STH_terranempire_flavour.23`)
- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.24.md) (`STH_terranempire_flavour.24`)

## Option 2 of 2: \[Root.Ruler.GetName\]'s reign has lasted long enough.

Button text key: `STH_terranempire_flavour.20.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - **Modifier:**
        - `factor = 1.25`
        - **Target "terranContendor":**
          - +2 Has Total Skill
      - **Modifier:**
        - `factor = 1.5`
        - **Target "terranContendor":**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 1.75`
        - **Target "terranContendor":**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **Target "terranContendor":**
          - +5 Has Total Skill
      - **Modifier:**
        - `factor = 2.25`
        - **Target "terranContendor":**
          - +6 Has Total Skill
      - **Modifier:**
        - `factor = 2.5`
        - **Target "terranContendor":**
          - +7 Has Total Skill
      - **Modifier:**
        - `factor = 2.75`
        - **Target "terranContendor":**
          - +8 Has Total Skill
      - **Modifier:**
        - `factor = 3`
        - **Target "terranContendor":**
          - +9 Has Total Skill
      - **Modifier:**
        - `factor = 3.25`
        - **Target "terranContendor":**
          - +10 Has Total Skill
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Resilient**
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Expertise: Military Theory**
      - **Modifier:**
        - `add = 10`
        - **Target "terranContendor":**
          - Has trait **Aggressive**
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Cautious**
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Devious**
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Duplicitous**
      - **Modifier:**
        - `add = 20`
        - **Target "terranContendor":**
          - Has trait **Vicious Rottweiler**
      - **Modifier:**
        - `add = 20`
        - **Target "terranContendor":**
          - Has trait **Legendary Admiral**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Nervous**
      - Trigger event [STH_terranempire_flavour.21](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.21.md) after 3 days
    - **50:**
      - **Modifier:**
        - `factor = 1.25`
        - **Target "terranEmperor":**
          - +2 Has Total Skill
      - **Modifier:**
        - `factor = 1.5`
        - **Target "terranEmperor":**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 1.75`
        - **Target "terranEmperor":**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **Target "terranEmperor":**
          - +5 Has Total Skill
      - **Modifier:**
        - `factor = 2.25`
        - **Target "terranEmperor":**
          - +6 Has Total Skill
      - **Modifier:**
        - `factor = 2.5`
        - **Target "terranEmperor":**
          - +7 Has Total Skill
      - **Modifier:**
        - `factor = 2.75`
        - **Target "terranEmperor":**
          - +8 Has Total Skill
      - **Modifier:**
        - `factor = 3`
        - **Target "terranEmperor":**
          - +9 Has Total Skill
      - **Modifier:**
        - `factor = 3.25`
        - **Target "terranEmperor":**
          - +10 Has Total Skill
      - **Modifier:**
        - `add = 10`
        - **Target "terranEmperor":**
          - Has trait **Deep Connections**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Warlike**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **From the Ranks**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Charismatic**
      - **Modifier:**
        - `add = 5`
        - **Target "terranEmperor":**
          - Has trait **Champion of the People**
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Carefree**
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Lethargic**
      - **Modifier:**
        - `add = 5`
        - **Target "terranContendor":**
          - Has trait **Arrogant**
      - **Modifier:**
        - `add = 2`
        - **Target "terranHeir":**
          - +2 Has Total Skill
      - **Modifier:**
        - `add = 3`
        - **Target "terranHeir":**
          - +3 Has Total Skill
      - **Modifier:**
        - `add = 4`
        - **Target "terranHeir":**
          - +4 Has Total Skill
      - **Modifier:**
        - `add = 5`
        - **Target "terranHeir":**
          - +5 Has Total Skill
      - **Modifier:**
        - `add = 6`
        - **Target "terranHeir":**
          - +6 Has Total Skill
      - **Modifier:**
        - `add = 7`
        - **Target "terranHeir":**
          - +7 Has Total Skill
      - **Modifier:**
        - `add = 8`
        - **Target "terranHeir":**
          - +8 Has Total Skill
      - **Modifier:**
        - `add = 9`
        - **Target "terranHeir":**
          - +9 Has Total Skill
      - **Modifier:**
        - `add = 10`
        - **Target "terranHeir":**
          - +10 Has Total Skill
      - Trigger event [STH_terranempire_flavour.22](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.22.md) after 3 days
    - **15:**
      - **Modifier:**
        - `factor = 1.25`
        - **Target "terranHeir":**
          - +2 Has Total Skill
      - **Modifier:**
        - `factor = 1.5`
        - **Target "terranHeir":**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 1.75`
        - **Target "terranHeir":**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **Target "terranHeir":**
          - +5 Has Total Skill
      - **Modifier:**
        - `factor = 2.25`
        - **Target "terranHeir":**
          - +6 Has Total Skill
      - **Modifier:**
        - `factor = 2.5`
        - **Target "terranHeir":**
          - +7 Has Total Skill
      - **Modifier:**
        - `factor = 2.75`
        - **Target "terranHeir":**
          - +8 Has Total Skill
      - **Modifier:**
        - `factor = 3`
        - **Target "terranHeir":**
          - +9 Has Total Skill
      - **Modifier:**
        - `factor = 3.25`
        - **Target "terranHeir":**
          - +10 Has Total Skill
      - **Modifier:**
        - `add = 5`
        - **Target "terranHeir":**
          - Has trait **Warlike**
      - **Modifier:**
        - `add = 5`
        - **Target "terranHeir":**
          - Has trait **From the Ranks**
      - Trigger event [STH_terranempire_flavour.23](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.23.md) after 3 days
    - **5:**
      - **Modifier:**
        - `add = 15`
        - **Target "terranHeir":**
          - Has trait **Reformer**
      - **Modifier:**
        - `factor = 2`
        - **Target "terranHeir":**
          - Has trait **Charismatic**
      - Trigger event [STH_terranempire_flavour.24](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.24.md) after 3 days

### Triggers events

- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.21.md) (`STH_terranempire_flavour.21`)
- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.22.md) (`STH_terranempire_flavour.22`)
- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.23.md) (`STH_terranempire_flavour.23`)
- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.24.md) (`STH_terranempire_flavour.24`)

## Triggered By (1)

Events that fire this event:

- [`STH_terranempire_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.21.md) (`STH_terranempire_flavour.21`) - from option 1, option 2
- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.22.md) (`STH_terranempire_flavour.22`) - from option 1, option 2
- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.23.md) (`STH_terranempire_flavour.23`) - from option 1, option 2
- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.24.md) (`STH_terranempire_flavour.24`) - from option 1, option 2

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md)
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.62.md) (`STH_terranempire_flavour.62`)
- depth 3: [`STH_terranempire_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md)
- depth 4: [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.20.md) (`STH_terranempire_flavour.20`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
