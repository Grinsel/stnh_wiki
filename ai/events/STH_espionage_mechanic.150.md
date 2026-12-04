# Undine Infiltration

- **Type:** Event
- **ID:** `STH_espionage_mechanic.150`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.150](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.150)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Undine Infiltration (text key `STH_espionage_mechanic.150.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineCells` ([image](https://www.stnewhorizons.org/pictures/undineCells.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

By recalling assets embedded in enemy empires, we are able to gather more intelligence than would be available through methods which would normally be employed to preserve said asset's cover. Thus increasing our intel on that species.

## Trigger Conditions

The event can only fire if:

- Is Undine Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - **For any owned leader where:**
      - Leader flag *"undine_infiltrator_for:@Root"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"undine_infiltrator_for:@Root"* is set
    - Remember this as target *"und_exfiltrationTarget1"*
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - **For any owned leader where:**
      - Leader flag *"undine_infiltrator_for:@Root"* is set
      - **Not:** Is the same as Target "und exfiltrationTarget1"
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"undine_infiltrator_for:@Root"* is set
      - **Not:** Is the same as Target "und exfiltrationTarget1"
    - Remember this as target *"und_exfiltrationTarget2"*
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - **For any owned leader where:**
      - Leader flag *"undine_infiltrator_for:@Root"* is set
      - **Not:** Is the same as Target "und exfiltrationTarget1"
      - **Not:** Is the same as Target "und exfiltrationTarget2"
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"undine_infiltrator_for:@Root"* is set
      - **Not:** Is the same as Target "und exfiltrationTarget1"
      - **Not:** Is the same as Target "und exfiltrationTarget2"
    - Remember this as target *"und_exfiltrationTarget3"*
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - **For any owned leader where:**
      - Leader flag *"undine_infiltrator_for:@Root"* is set
      - **Not:** Is the same as Target "und exfiltrationTarget1"
      - **Not:** Is the same as Target "und exfiltrationTarget2"
      - **Not:** Is the same as Target "und exfiltrationTarget3"
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"undine_infiltrator_for:@Root"* is set
      - **Not:** Is the same as Target "und exfiltrationTarget1"
      - **Not:** Is the same as Target "und exfiltrationTarget2"
      - **Not:** Is the same as Target "und exfiltrationTarget3"
    - Remember this as target *"und_exfiltrationTarget4"*

## Options (6)

1. Exfiltrate \[exfiltrationTarget1.GetName\] from \[exfiltrationTarget1.Owner.GetName\]. (\[exfiltrationTarget1.GetTitle\])
2. Exfiltrate \[exfiltrationTarget2.GetName\] from \[exfiltrationTarget2.Owner.GetName\]. (\[exfiltrationTarget2.GetTitle\])
3. Exfiltrate \[exfiltrationTarget3.GetName\] from \[exfiltrationTarget3.Owner.GetName\]. (\[exfiltrationTarget3.GetTitle\])
4. Exfiltrate \[exfiltrationTarget4.GetName\] from \[exfiltrationTarget4.Owner.GetName\]. (\[exfiltrationTarget4.GetTitle\])
5. Revise List.
6. Back.

## Option 1 of 6: Exfiltrate \[exfiltrationTarget1.GetName\] from \[exfiltrationTarget1.Owner.GetName\]. (\[exfiltrationTarget1.GetTitle\])

Button text key: `STH_dominion_flavour.1050.a`

### Requires

The option can only be picked if:

- Target "und exfiltrationTarget1" exists

### Shows if

The option is only shown if:

- Target "und exfiltrationTarget1" exists

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.152](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.152.md)
  - **Target "und exfiltrationTarget1.owner":**
    - Trigger event [STH_espionage_mechanic.151](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.151.md) after 7 days

### Triggers events

- [Infiltrator Missing in Action](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.151.md) (`STH_espionage_mechanic.151`)
- [Infiltrator Recovered](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.152.md) (`STH_espionage_mechanic.152`)

## Option 2 of 6: Exfiltrate \[exfiltrationTarget2.GetName\] from \[exfiltrationTarget2.Owner.GetName\]. (\[exfiltrationTarget2.GetTitle\])

Button text key: `STH_dominion_flavour.1050.b`

### Requires

The option can only be picked if:

- Target "und exfiltrationTarget2" exists

### Shows if

The option is only shown if:

- Target "und exfiltrationTarget2" exists

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.152](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.152.md)
  - **Target "und exfiltrationTarget2.owner":**
    - Trigger event [STH_espionage_mechanic.151](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.151.md) after 7 days

### Triggers events

- [Infiltrator Missing in Action](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.151.md) (`STH_espionage_mechanic.151`)
- [Infiltrator Recovered](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.152.md) (`STH_espionage_mechanic.152`)

## Option 3 of 6: Exfiltrate \[exfiltrationTarget3.GetName\] from \[exfiltrationTarget3.Owner.GetName\]. (\[exfiltrationTarget3.GetTitle\])

Button text key: `STH_dominion_flavour.1050.c`

### Requires

The option can only be picked if:

- Target "und exfiltrationTarget3" exists

### Shows if

The option is only shown if:

- Target "und exfiltrationTarget3" exists

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.152](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.152.md)
  - **Target "und exfiltrationTarget3.owner":**
    - Trigger event [STH_espionage_mechanic.151](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.151.md) after 7 days

### Triggers events

- [Infiltrator Missing in Action](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.151.md) (`STH_espionage_mechanic.151`)
- [Infiltrator Recovered](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.152.md) (`STH_espionage_mechanic.152`)

## Option 4 of 6: Exfiltrate \[exfiltrationTarget4.GetName\] from \[exfiltrationTarget4.Owner.GetName\]. (\[exfiltrationTarget4.GetTitle\])

Button text key: `STH_dominion_flavour.1050.d`

### Requires

The option can only be picked if:

- Target "und exfiltrationTarget4" exists

### Shows if

The option is only shown if:

- Target "und exfiltrationTarget4" exists

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.152](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.152.md)
  - **Target "und exfiltrationTarget4.owner":**
    - Trigger event [STH_espionage_mechanic.151](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.151.md) after 7 days

### Triggers events

- [Infiltrator Missing in Action](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.151.md) (`STH_espionage_mechanic.151`)
- [Infiltrator Recovered](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.152.md) (`STH_espionage_mechanic.152`)

## Option 5 of 6: Revise List.

Button text key: `STH_dominion_flavour.1050.y`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.150](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.150.md)

### Triggers events

- [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.150.md) (`STH_espionage_mechanic.150`)

## Option 6 of 6: Back.

Button text key: `STH_dominion_flavour.1050.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_espionage_mechanic.100](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.100.md)

### Triggers events

- [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.100.md) (`STH_espionage_mechanic.100`)

## Triggered By (2)

Events that fire this event:

- [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.100.md) (`STH_espionage_mechanic.100`) - via option 2 "Recall an Infiltrator from action."
- [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.150.md) (`STH_espionage_mechanic.150`) - via option 5 "Revise List."

## Triggers (4)

Events this event fires:

- [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.100.md) (`STH_espionage_mechanic.100`) - from option 6
- [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.150.md) (`STH_espionage_mechanic.150`) - from option 5
- [Infiltrator Missing in Action](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.151.md) (`STH_espionage_mechanic.151`) - from option 1, option 2, option 3, option 4
- [Infiltrator Recovered](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.152.md) (`STH_espionage_mechanic.152`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.100.md) (`STH_espionage_mechanic.100`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.100.md) (`STH_espionage_mechanic.100`)
- depth 1: [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.150.md) (`STH_espionage_mechanic.150`) <- **this event**
- depth 2: [Infiltrator Missing in Action](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.151.md) (`STH_espionage_mechanic.151`)
- depth 2: [Infiltrator Recovered](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.152.md) (`STH_espionage_mechanic.152`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
