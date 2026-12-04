# A mysterious contact

- **Type:** Event
- **ID:** `STH_synthetics.3`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.3](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** A mysterious contact (text key `STH_synthetics.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Hello, I am Doctor Dahj Asha and I need your help. Up until a few days ago I was a scientist working at the Daystrom Institute when I was attacked by unknown assassins. My android programming kicked in and I was able to escape, now every instinct I have is telling me to seek you out \[romulan_nova_rescue_leader.GetName\] and that I would be safe with you.

**Condition** (this text is used if):

- Country flag *"united_federation_of_planets"* is set

## Description variant 2 of 3

Hello, I am Doctor Dahj Asha and I need your help. Up until a few days ago I was a scientist working at one of the top research institutes in the country, when I was attacked by unknown assassins. My android programming kicked in and I was able to escape, now every instinct I have is telling me to seek you out \[romulan_nova_rescue_leader.GetName\].

**Condition** (this text is used if):

- **Not:** Country flag *"united_federation_of_planets"* is set

## Description variant 3 of 3

Hello, I am Doctor Dahj Asha and I need your help. Up until a few days ago I was a scientist working at one of the top research institutes in one of your neighbouring empires. I reached out to them for help but they rejected me, I have travelled to the only empire I know who may be able to help me.

**Condition** (this text is used if):

- Country flag *"sth_synthetics_retry"* is set

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_synthetics.3"*
- **Create a new leader:**
  - Class: Scientist
  - Name: Dahj Asha
  - Species: Event Target:Organic Android
  - Gender: Female
  - +3 Set Age
  - +2 Skill
  - **Traits:**
    - Trait: Spark of Genius
    - Trait: Doctor
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Change Leader Portrait: CharDahjAsha
    - Set leader flag *"dahjAsha"*
- **The newly created leader:**
  - Remember this as target *"leader_dahjasha"*
- **Create a new fleet:**
  - **Effect:**
    - Transfer ownership to: The root scope -> The owner
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Science Ship
      - Prefix: **yes**
    - Set Fleet Stance: Evasive
    - Set Location: Root.Capital Scope
- **The newly created fleet:**
  - Set fleet flag *"dahj_ship"*
  - Set Leader: Event Target:Leader Dahjasha
- **If the following is true:**
  - **For any owned leader where:**
    - Leader flag *"romulan_nova_rescue_leader"* is set
    - Is Stnh Commander: **yes**
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"romulan_nova_rescue_leader"* is set
    - Set leader flag *"asha_trusted"*
    - Remember this as target *"asha_trusted_leader"*
    - +550 Add Experience
    - Gain trait: **Loyal Leader**
- **Otherwise, if:**
  - **For any owned leader where:**
    - Is Stnh Commander: **yes**
    - Leader flag *"sthero"* is set OR Has trait **Heroic Engineer** OR Is Heroic Leader:
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
      - Leader flag *"sthero"* is set OR Has trait **Heroic Engineer** OR Is Heroic Leader:
    - Set leader flag *"asha_trusted"*
    - Remember this as target *"asha_trusted_leader"*
    - +250 Add Experience
    - Gain trait: **Loyal Leader**
- **Otherwise, if:**
  - **For any owned leader where:**
    - Is Stnh Commander: **yes**
    - Has Total Skill: at least 3
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
      - Is Stnh Commander: **yes**
      - Has Total Skill: at least 3
    - Set leader flag *"asha_trusted"*
    - Remember this as target *"asha_trusted_leader"*
    - +250 Add Experience
    - Gain trait: **Loyal Leader**

## Options (5)

1. Please tell us who you are?
2. Why do you believe that \[romulan_nova_rescue_leader.GetName\] can help?
3. What must be done?
4. Hang on, we will find you.
5. You shall receive no help from us.

## Option 1 of 5: Please tell us who you are?

Button text key: `STH_synthetics.3.a`

### Effects

- **Response text:** Until a few days ago I was a promising scientist, but following an attack a new side of me awoke. I cannot explain it, but I just know that I am more than I was before and part of something I cannot fathom.
- *Dialog only - no gameplay effects*

## Option 2 of 5: Why do you believe that \[romulan_nova_rescue_leader.GetName\] can help?

Button text key: `STH_synthetics.3.b`

### Effects

- **Response text:** I can only say that it feels like an instinct, but every part of my programming is telling me that you will help me.
- *Dialog only - no gameplay effects*

## Option 3 of 5: What must be done?

Button text key: `STH_synthetics.3.c`

### Effects

- **Response text:** I must find my twin sister, between us we should be able to solve this mystery, please come and find me on \[Root.capital_scope.GetName\] and we can talk properly.
- *Dialog only - no gameplay effects*

## Option 4 of 5: Hang on, we will find you.

Button text key: `STH_synthetics.3.d`

### Effects

- Gain Influence +10, Unity +5
- **Begin event chain:**
  - Event Chain: Picard 1 Chain
  - **Target:** THIS
- Set variable *"la_sirena_crew"* = 0
- **Enable special project:**
  - Name: Return to \[Root.capital_scope.GetName\] to investigate mysterious contact
  - Location: Root.Capital Scope
  - Owner: Root
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"dahjAsha"* is set
  - Exile leader as: dahjAsha_exiled
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"dahj_ship"* is set
  - Delete Fleet: This
- ***Behind the scenes:***
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - Trigger event [STH_synthetics.34](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) after 200 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) (`STH_synthetics.34`)

## Option 5 of 5: You shall receive no help from us.

Button text key: `STH_synthetics.3.e`

### Effects

- Gain Influence -10, Unity -5
- ***Behind the scenes:***
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"dahjAsha"* is set
    - **Kill leader:**
      - Show Notification: **no**
  - **Pick a random country:**
    - **Where:**
      - **None of these:**
        - Country flag *"romulan_star_empire"* is set
        - Country flag *"romulan_nova_rescue_country"* is set
      - Is player-controlled OR Country flag *"alpha_beta_empire"* is set
    - Trigger event [STH_synthetics.3](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) after 60 days (random delay up to 30 days)
    - Set country flag *"sth_synthetics_retry"*

### Triggers events

- [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`)

### Flags set

`sth_synthetics_retry`

## Triggered By (2)

Events that fire this event:

- [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md) - via its own effects (not a specific option)
- [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`) - via option 5 "You shall receive no help from us."

## Triggers (2)

Events this event fires:

- [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`) - from option 5
- [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) (`STH_synthetics.34`) - from option 4

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)
- depth 5: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`)
- depth 6: [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md)
- depth 7: [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `picard_1_chain`

- **Title:** none in the data
- **Counters:** `crew_recruited` (goal 5)
- **Picture:** `sth_GFX_evt_LaSirena`
- **Source file:** `STH_picard_1_event_chains.txt`
- **Other events referring to it (8):** [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`), [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`), [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`), [Soji Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.32.md) (`STH_synthetics.32`), [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`), [Zhat Vash: Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) (`STH_synthetics.41`), [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`), [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)

## Flags set by this event

`asha_trusted`, `dahj_ship`, `dahjAsha`, `fixPortrait`, `sth_synthetics_retry`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
