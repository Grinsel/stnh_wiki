# Infiltrator Recovered

- **Type:** Event
- **ID:** `STH_espionage_mechanic.152`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.152](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.152)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Infiltrator Recovered (text key `STH_espionage_mechanic.152.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undine_bio` ([image](https://www.stnewhorizons.org/pictures/undine_bio.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

We have successfully withdrawn our agent disguised as the \[From.Owner.GetName\] leader \[From.GetName\]. The information they can present back on \[From.Owner.GetName\] will benefit us greatly. The Infiltrator will require time to re-adjust to being a glorious Undine warrior once again.

## Trigger Conditions

The event can only fire if:

- The source exists

## Options (1)

1. Welcome home.

## Option 1 of 1: Welcome home.

Button text key: `STH_espionage_mechanic.152.a`

### Effects

- **The source:**
  - Root Get Exfiltration Bonus: **yes**
- **Pick a random spy network:**
  - **Where:**
    - **Target:**
      - Is the same as The root scope -> Contact Country
  - **Create espionage asset:**
    - Type: Undine Infiltrator
- Gain 35 intel on The source

## Triggered By (1)

Events that fire this event:

- [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.150.md) (`STH_espionage_mechanic.150`) - via option 1 "Exfiltrate \[exfiltrationTarget1.GetName\] from \[exfiltrationTarget1.Owner.GetName\]. (\[exfiltrationTarget1.GetTitle\])", option 2 "Exfiltrate \[exfiltrationTarget2.GetName\] from \[exfiltrationTarget2.Owner.GetName\]. (\[exfiltrationTarget2.GetTitle\])", option 3 "Exfiltrate \[exfiltrationTarget3.GetName\] from \[exfiltrationTarget3.Owner.GetName\]. (\[exfiltrationTarget3.GetTitle\])", option 4 "Exfiltrate \[exfiltrationTarget4.GetName\] from \[exfiltrationTarget4.Owner.GetName\]. (\[exfiltrationTarget4.GetTitle\])"

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.100.md) (`STH_espionage_mechanic.100`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.100.md) (`STH_espionage_mechanic.100`)
- depth 1: [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.150.md) (`STH_espionage_mechanic.150`)
- depth 2: [Infiltrator Missing in Action](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.151.md) (`STH_espionage_mechanic.151`)
- depth 2: [Infiltrator Recovered](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.152.md) (`STH_espionage_mechanic.152`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
