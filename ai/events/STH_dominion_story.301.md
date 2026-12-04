# Apocalypse Rising

- **Type:** Event
- **ID:** `STH_dominion_story.301`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.301](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.301)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Apocalypse Rising (text key `STH_dominion_story.301.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominionWar2` ([image](https://www.stnewhorizons.org/pictures/dominionWar2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Our first step in conquering the Alpha Quadrant is capturing and securing the anomaly also known as the Bajoran Wormhole.

Our spies within the Alpha Quadrant have confirmed that the system is owned by a the \[bajor_overlord_owned.GetName\] who are the overlords to a primitive race known as the Bajorans. Our Jem'Hadar forces are confident that they could best this race in open combat, however the Vorta advise reaching out in an attempt to negotiate access.

## Description variant 2 of 4

Our first step in conquering the Alpha Quadrant is capturing and securing the anomaly also known as the Bajoran Wormhole.

Our spies within the Alpha Quadrant have confirmed that the system is owned by a primitive race of religious fanatics known as the Bajorans. Their military might is nothing in comparison to the force of our Jem'Hadar warriors. We should contact them and demand access via the wormhole.

## Description variant 3 of 4

Our first step in conquering the Alpha Quadrant is capturing and securing the anomaly also known as the Bajoran Wormhole.

Our Founders within the Alpha Quadrant have confirmed that the system is owned by a government who call themselves the United Federation of Planets an organisation that pride themselves in interfering in affairs that should not concern them. They would make a fine challenge for the Jem'Hadar, but we should open communications to avoid a war on multiple fronts.

## Description variant 4 of 4

Our envoys to the Cardassian Union confirm that they have already secured the anomaly within the Bajoran system, which will give us access to the Alpha Quadrant and make an important staging ground for our assault.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"quadrant_invasion_invader"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - **The owner:**
    - **If the following is true:**
      - Is a subject/vassal
      - **Not:** Has authority type **Federation Sector**
      - **The overlord:**
        - **Not:** Country flag *"cardassian_union"* is set
    - **Then do:**
      - Remember this as target *"bajor_overlord_owned"*
      - Set country flag *"gatekeeper_bajor_overlord_owned"*
      - Set country flag *"quadrant_invasion_gatekeeper"*
    - **If the following is true:**
      - Is independent
      - Country flag *"bajoran_republic"* is set
      - **Not:** Country type is **Ufp Member World**
    - **Then do:**
      - Remember this as target *"bajor_independant"*
      - Set country flag *"gatekeeper_bajor_independant"*
      - Set country flag *"quadrant_invasion_gatekeeper"*
    - **If the following is true:**
      - Country type is **Ufp Member World**
    - **Then do:**
      - Remember this as target *"bajor_ufp"*
      - Set country flag *"gatekeeper_bajor_ufp"*
      - Set country flag *"quadrant_invasion_gatekeeper"*
    - **If the following is true:**
      - Is a subject/vassal
      - **Not:** Country type is **Ufp Member World**
      - **The overlord:**
        - Country flag *"cardassian_union"* is set
    - **Then do:**
      - Remember this as target *"bajor_cardassian_owned"*
      - Set country flag *"gatekeeper_bajor_cardassian_owned"*
      - Set country flag *"quadrant_invasion_gatekeeper"*
    - **If the following is true:**
      - Country flag *"cardassian_union"* is set
    - **Then do:**
      - Remember this as target *"bajor_cardassian_owned"*
      - Set country flag *"gatekeeper_bajor_cardassian_owned"*
      - Set country flag *"quadrant_invasion_gatekeeper"*

## Options (6)

1. Approach \[bajor_independant.GetName\].
2. Approach \[bajor_overlord_owned.GetName\].
3. Approach the Federation.
4. Approach the Federation.
5. Prepare the assault.
6. Approach the Federation.

## Option 1 of 6: Approach \[bajor_independant.GetName\].

Button text key: `STH_dominion_story.301.b`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"gatekeeper_bajor_independant"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"gatekeeper_bajor_independant"* is set
  - Trigger event [STH_dominion_story.302](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) after 2 days
  - Set country flag *"cardassian_dom_enemy"*

### Triggers events

- [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) (`STH_dominion_story.302`)

### Flags set

`cardassian_dom_enemy`

## Option 2 of 6: Approach \[bajor_overlord_owned.GetName\].

Button text key: `STH_dominion_story.301.a`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"gatekeeper_bajor_overlord_owned"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"gatekeeper_bajor_overlord_owned"* is set
  - Trigger event [STH_dominion_story.302](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) after 2 days
  - Set country flag *"cardassian_dom_enemy"*

### Triggers events

- [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) (`STH_dominion_story.302`)

### Flags set

`cardassian_dom_enemy`

## Option 3 of 6: Approach the Federation.

Button text key: `STH_dominion_story.301.c`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"gatekeeper_bajor_ufp"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_dominion_story.302](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) after 2 days
  - Set country flag *"cardassian_dom_enemy"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1000`

### Triggers events

- [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) (`STH_dominion_story.302`)

### Flags set

`cardassian_dom_enemy`

## Option 4 of 6: Approach the Federation.

Button text key: `STH_dominion_story.301.c`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"dominion_war_situation_target"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominion_war_situation_target"* is set
  - Trigger event [STH_dominion_story.302](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) after 2 days
  - Set country flag *"cardassian_dom_enemy"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 9000`

### Triggers events

- [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) (`STH_dominion_story.302`)

### Flags set

`cardassian_dom_enemy`

## Option 5 of 6: Prepare the assault.

Button text key: `STH_dominion_story.301.d`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"gatekeeper_bajor_cardassian_owned"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_dominion_story.302](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) after 2 days

### Triggers events

- [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) (`STH_dominion_story.302`)

## Option 6 of 6: Approach the Federation.

Button text key: `STH_dominion_story.301.c`

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"gatekeeper_bajor_cardassian_owned"* is set
  - Country flag *"gatekeeper_bajor_ufp"* is set
  - Country flag *"gatekeeper_bajor_independant"* is set
  - Country flag *"gatekeeper_bajor_overlord_owned"* is set

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_dominion_story.302](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) after 2 days
  - Set country flag *"cardassian_dom_enemy"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 9000`

### Triggers events

- [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) (`STH_dominion_story.302`)

### Flags set

`cardassian_dom_enemy`

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_story.300`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.300.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) (`STH_dominion_story.302`) - from option 1, option 2, option 3, option 4, option 5, option 6

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)
- depth 10: [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`)
- depth 11: [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) (`STH_dominion_story.302`)
- depth 12: [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.301.md) (`STH_dominion_story.301`) <- **this event**

## Flags set by this event

`cardassian_dom_enemy`, `gatekeeper_bajor_cardassian_owned`, `gatekeeper_bajor_independant`, `gatekeeper_bajor_overlord_owned`, `gatekeeper_bajor_ufp`, `quadrant_invasion_gatekeeper`, `quadrant_invasion_invader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
