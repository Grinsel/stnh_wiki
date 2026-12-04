# \[cardassia_ufp_border_ship_violation.GetName\] destroyed whilst on humanitarian mission

- **Type:** Event
- **ID:** `STH_galactic_war.22`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.22](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** \[cardassia_ufp_border_ship_violation.GetName\] destroyed whilst on humanitarian mission (text key `STH_galactic_war.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

Reports are coming in that one of our ships, the \[cardassia_ufp_border_ship_violation.GetName\] has been shot down whilst on route to deliver crucial medical supplies to the colony on \[border_war_plague_planet.GetName\], the ship managed to send out a distress call before it was destroyed and named their attackers as the Cardassians!

## Description variant 2 of 6

Reports are coming in that one of our ships, the \[cardassia_ufp_border_ship_violation.GetName\] has been shot down whilst on route to deliver crucial medical supplies to the colony on \[border_war_plague_planet.GetName\], the ship was lost with all hands along with its lifesaving cargo, there is circumstantial evidence at the scene pointing to an attack from across the Cardassian border, but no hard evidence to substantiate these claims.

## Description variant 3 of 6

Reports are coming in that one of our ships, the \[cardassia_ufp_border_ship_violation.GetName\] has been shot down whilst on route to deliver crucial medical supplies to the colony on \[border_war_plague_planet.GetName\], the ship managed to launch several escape pods, the surviving crew members all confirmed that their attackers were clearly Cardassian.

## Description variant 4 of 6

Reports are coming in that one of our ships, the \[cardassia_ufp_border_ship_violation.GetName\] has been shot down whilst on route to deliver crucial medical supplies to the colony on \[border_war_plague_planet.GetName\], the ship managed to launch several escape pods, the surviving crew members all share the same story of a swift, deadly and precise attack that was over before their attackers could be identified, however the strong suspicion remains that this was the work of a Cardassian attack fleet.

## Description variant 5 of 6

Reports are coming in that the \[cardassia_ufp_border_ship_violation.GetName\] came under heavy fire whilst attempting to deliver crucial medical supplies to the colony on \[border_war_plague_planet.GetName\], the ship whilst heavily damaged is salvagable along with its precious cargo. It appears their attackers were Cardassian in origin and were forced to retreat when a Vulcan trading vessel picked up the distress call.

## Description variant 6 of 6

Reports are coming in that the \[cardassia_ufp_border_ship_violation.GetName\] came under heavy fire whilst attempting to deliver crucial medical supplies to the colony on \[border_war_plague_planet.GetName\], the ship whilst heavily damaged is salvagable along with its precious cargo.

The attackers appear to have retreated when they picked up the long range scans from a Tellarite convoy on route. The Tellarites were unable to confirm for certain, but they believe the attackers were from the Cardassian military.

## Trigger Conditions

The event can only fire if:

- Global flag *"galactic_war_YES"* is set
- **Any Situation:**
  - Is Situation Type: Federation - Cardassian Border Tension.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is AI-controlled
- **Then do:**
  - **Pick a random owned ship:**
    - **Where:**
      - Is Hero Ship: **no**
      - Ship class is **Science Ship**
    - Set ship flag *"cardassia_ufp_border_ship_violation"*
    - Remember this as target *"cardassia_ufp_border_ship_violation"*
- **Randomly choose one of:**
  - **33:**
    - **Modifier:**
      - `factor = 0.3`
      - Country flag *"cardassians_discovered"* is set
    - **Modifier:**
      - `factor = 2`
      - Country flag *"cardassians_not_discovered"* is set
    - **Modifier:**
      - `factor = 4`
      - Country flag *"cardassian_federation_border_war_bombing_large"* is set
    - **Modifier:**
      - `factor = 2`
      - Country flag *"cardassian_federation_border_war_bombing_medium"* is set
    - Set country flag *"cardassia_ufp_border_ship_destoyed"*
  - **33:**
    - **Modifier:**
      - `factor = 0.5`
      - Country flag *"cardassians_discovered"* is set
    - **Modifier:**
      - `factor = 3`
      - Country flag *"cardassians_not_discovered"* is set
    - **Modifier:**
      - `factor = 4`
      - Country flag *"cardassian_federation_border_war_bombing_large"* is set
    - **Modifier:**
      - `factor = 4`
      - Country flag *"cardassian_federation_border_war_bombing_medium"* is set
    - Set country flag *"cardassia_ufp_border_ship_leader"*
  - **33:**
    - **Modifier:**
      - `factor = 2`
      - Country flag *"cardassians_discovered"* is set
    - **Modifier:**
      - `factor = 0.3`
      - Country flag *"cardassians_not_discovered"* is set
    - **Modifier:**
      - `factor = 4`
      - Country flag *"cardassian_federation_border_war_bombing_large"* is set
    - **Modifier:**
      - `factor = 3`
      - Country flag *"cardassian_federation_border_war_bombing_medium"* is set
    - **Modifier:**
      - `factor = 2`
      - Country flag *"cardassian_federation_border_war_bombing_small"* is set
    - Set country flag *"cardassia_ufp_border_ship_damaged"*
- **For every country:**
  - **Where:**
    - Has communications with Target "united federation of planets"
    - **None of these:**
      - Is the same as Target "united federation of planets"
      - Is the same as Target "cardassian union"
  - Trigger event [STH_galactic_war.24](https://www.stnewhorizons.org/ai/events/STH_galactic_war.24.md)

## Options (4)

1. Cardassia will attone for this.
2. Suspect Cardassian involvement.
3. Cardassia will attone for this.
4. Suspect Cardassian involvement.

## Option 1 of 4: Cardassia will attone for this.

Button text key: `STH_galactic_war.22.a`

### Shows if

The option is only shown if:

- Country flag *"cardassians_discovered"* is set
- Country flag *"cardassia_ufp_border_ship_destoyed"* is set OR Country flag *"cardassia_ufp_border_ship_leader"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Set country flag *"ufp_border_threat"*
  - Trigger event [STH_galactic_war.25](https://www.stnewhorizons.org/ai/events/STH_galactic_war.25.md) after 3 days
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"cardassia_ufp_border_ship_violation"* is set
  - Destroy Ship: THIS

### Triggers events

- [Transmission from Starfleet](https://www.stnewhorizons.org/ai/events/STH_galactic_war.25.md) (`STH_galactic_war.25`)

### Flags set

`ufp_border_threat`

## Option 2 of 4: Suspect Cardassian involvement.

Button text key: `STH_galactic_war.22.b`

### Shows if

The option is only shown if:

- Country flag *"cardassians_not_discovered"* is set
- Country flag *"cardassia_ufp_border_ship_destoyed"* is set OR Country flag *"cardassia_ufp_border_ship_leader"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Set country flag *"ufp_border_no_threat"*
  - Trigger event [STH_galactic_war.25](https://www.stnewhorizons.org/ai/events/STH_galactic_war.25.md) after 3 days
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"cardassia_ufp_border_ship_violation"* is set
  - Destroy Ship: THIS

### Triggers events

- [Transmission from Starfleet](https://www.stnewhorizons.org/ai/events/STH_galactic_war.25.md) (`STH_galactic_war.25`)

### Flags set

`ufp_border_no_threat`

## Option 3 of 4: Cardassia will attone for this.

Button text key: `STH_galactic_war.22.c`

### Shows if

The option is only shown if:

- Country flag *"cardassians_discovered"* is set
- Country flag *"cardassia_ufp_border_ship_damaged"* is set

### Effects

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"cardassia_ufp_border_ship_violation"* is set
  - +0.75 Reduce Hp Percent
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Set country flag *"ufp_border_threat"*
  - Trigger event [STH_galactic_war.25](https://www.stnewhorizons.org/ai/events/STH_galactic_war.25.md) after 3 days

### Triggers events

- [Transmission from Starfleet](https://www.stnewhorizons.org/ai/events/STH_galactic_war.25.md) (`STH_galactic_war.25`)

### Flags set

`ufp_border_threat`

## Option 4 of 4: Suspect Cardassian involvement.

Button text key: `STH_galactic_war.22.d`

### Shows if

The option is only shown if:

- Country flag *"cardassians_not_discovered"* is set
- Country flag *"cardassia_ufp_border_ship_damaged"* is set

### Effects

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"cardassia_ufp_border_ship_violation"* is set
  - +0.85 Reduce Hp Percent
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Set country flag *"ufp_border_no_threat"*
  - Trigger event [STH_galactic_war.25](https://www.stnewhorizons.org/ai/events/STH_galactic_war.25.md) after 3 days

### Triggers events

- [Transmission from Starfleet](https://www.stnewhorizons.org/ai/events/STH_galactic_war.25.md) (`STH_galactic_war.25`)

### Flags set

`ufp_border_no_threat`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Random Situation:**
  - **Where:**
    - Is Situation Type: Federation - Cardassian Border Tension.
  - Set Situation Locked: **no**

## Triggered By (1)

Events that fire this event:

- [Healthcare Emergency declared on \[border_war_plague_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.20.md) (`STH_galactic_war.20`) - via option 2 "Send aid."

## Triggers (2)

Events this event fires:

- [Tension rises between the UFP and Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_galactic_war.24.md) (`STH_galactic_war.24`) - from the event's own effects (not a specific option)
- [Transmission from Starfleet](https://www.stnewhorizons.org/ai/events/STH_galactic_war.25.md) (`STH_galactic_war.25`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md)
- depth 1: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`)
- depth 2: [Federation War Conference](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) (`STH_galactic_war.12`)
- depth 3: [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md)
- depth 4: [Federation-\[cardassian_federation_border_war_neighbour.GetName\] Peace Summit](https://www.stnewhorizons.org/ai/events/STH_galactic_war.14.md) (`STH_galactic_war.14`)
- depth 5: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_galactic_war.17.md) (`STH_galactic_war.17`)
- depth 6: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.18.md) (`STH_galactic_war.18`)
- depth 7: [Incoming Transmission from Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_galactic_war.19.md) (`STH_galactic_war.19`)
- depth 8: [Healthcare Emergency declared on \[border_war_plague_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.20.md) (`STH_galactic_war.20`)
- depth 9: [\[cardassia_ufp_border_ship_violation.GetName\] destroyed whilst on humanitarian mission](https://www.stnewhorizons.org/ai/events/STH_galactic_war.22.md) (`STH_galactic_war.22`) <- **this event**

## Flags set by this event

`cardassia_ufp_border_ship_damaged`, `cardassia_ufp_border_ship_destoyed`, `cardassia_ufp_border_ship_leader`, `cardassia_ufp_border_ship_violation`, `ufp_border_no_threat`, `ufp_border_threat`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
