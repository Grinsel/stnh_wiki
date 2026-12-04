# The Garidian expansion

- **Type:** Event
- **ID:** `STH_romulan_flavour.2001`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.2001](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** The Garidian expansion (text key `STH_romulan_flavour.2001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

\[Root.GetRulerTitle\], I am \[garidian_republic.GetRulerName\] and as a representative of your loyal partner, the Garidian Republic, I am asking for your aid and expertice to make it possible for the Garidian people rise to the stars and expand our presense to other star systems. As the mighty Romulan Star Empire has done before us.

## Options (3)

1. Allow the Garidians to expand.
2. Ask again in two years.
3. Deny the Garidian expansion.

## Option 1 of 3: Allow the Garidians to expand.

Button text key: `STH_romulan_flavour.2001.a`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 400
  - Resource: Energy Credits
  - Value: at least 3500
  - Resource: Trained Officers
  - Value: at least 300

### Effects

- Gain Influence -400, Energy Credits -3500, Trained Officers -300
- Set country flag *"garidian_republic_expansion_allowed"*
- Trigger event [STH_romulan_flavour.2002](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2002.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 85`

### Triggers events

- [`STH_romulan_flavour.2002`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2002.md)

### Flags set

`garidian_republic_expansion_allowed`

## Option 2 of 3: Ask again in two years.

Button text key: `STH_romulan_flavour.2001.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 3 of 3: Deny the Garidian expansion.

Button text key: `STH_romulan_flavour.2001.c`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"garidian_republic"* is set
  - Apply opinion modifier *"opinion_garidian_expansion_not_allowed"* towards The root scope
- Set country flag *"garidian_republic_expansion_denied"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Flags set

`garidian_republic_expansion_denied`

## Triggered By (1)

Events that fire this event:

- [`STH_romulan_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2000.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_romulan_flavour.2002`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2002.md) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_romulan_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2000.md)
- depth 1: [The Garidian expansion](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2001.md) (`STH_romulan_flavour.2001`) <- **this event**
- depth 2: [`STH_romulan_flavour.2002`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2002.md)

## Flags set by this event

`garidian_republic_expansion_allowed`, `garidian_republic_expansion_denied`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
