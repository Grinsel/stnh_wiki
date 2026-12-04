# Infiltrator Missing in Action

- **Type:** Event
- **ID:** `STH_espionage_mechanic.151`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.151](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.151)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Infiltrator Missing in Action (text key `STH_espionage_mechanic.151.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

One of our key leaders in the \[Root.GetName\] fleet, \[From.GetName\], has disappeared without a trace.

Nobody has seen from \[From.GetHerHim\] for several days now.

**Condition** (this text is used if):

- **The source:**
  - Is Stnh Commander: **yes**

## Description variant 2 of 5

An important General in \[Root.GetName\] planetary defence forces, \[From.GetName\], has disappeared without a trace.

They have failed to report in for their duty shift for a number of days now, which is most unlike them.

**Condition** (this text is used if):

- **The source:**
  - Is Army Leader: **yes**

## Description variant 3 of 5

Governor \[From.GetName\] has disappeared without a trace.

Their assistant has seen from \[From.GetHerHim\] for several days now as concerns start to rise.

**Condition** (this text is used if):

- **The source:**
  - Leader Class: Official

## Description variant 4 of 5

A key leader in the \[Root.GetName\] scientific establishment, \[From.GetName\], has disappeared without a trace.

Nobody has seen from \[From.GetHerHim\] for several days now, suspecting they have gotten caught up in work and simply forgot to check in.

**Condition** (this text is used if):

- **The source:**
  - Leader Class: Scientist

## Description variant 5 of 5

\[From.GetName\], has disappeared without a word.

Nobody has seen from \[From.GetHerHim\] for several days now, causing alarm within \[Root.GetSpyService\] ranks.

**Condition** (this text is used if):

- **The source:**
  - Is the ruler

## Trigger Conditions

The event can only fire if:

- The source exists

## Options (1)

1. This is most strange.

## Option 1 of 1: This is most strange.

Button text key: `STH_espionage_mechanic.151.a`

### Effects

- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.150.md) (`STH_espionage_mechanic.150`) - via option 1 "Exfiltrate \[exfiltrationTarget1.GetName\] from \[exfiltrationTarget1.Owner.GetName\]. (\[exfiltrationTarget1.GetTitle\])", option 2 "Exfiltrate \[exfiltrationTarget2.GetName\] from \[exfiltrationTarget2.Owner.GetName\]. (\[exfiltrationTarget2.GetTitle\])", option 3 "Exfiltrate \[exfiltrationTarget3.GetName\] from \[exfiltrationTarget3.Owner.GetName\]. (\[exfiltrationTarget3.GetTitle\])", option 4 "Exfiltrate \[exfiltrationTarget4.GetName\] from \[exfiltrationTarget4.Owner.GetName\]. (\[exfiltrationTarget4.GetTitle\])"

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.100.md) (`STH_espionage_mechanic.100`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.100.md) (`STH_espionage_mechanic.100`)
- depth 1: [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.150.md) (`STH_espionage_mechanic.150`)
- depth 2: [Infiltrator Missing in Action](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.151.md) (`STH_espionage_mechanic.151`) <- **this event**
- depth 2: [Infiltrator Recovered](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.152.md) (`STH_espionage_mechanic.152`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
