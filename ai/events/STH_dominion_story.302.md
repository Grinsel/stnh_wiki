# Apocalypse Rising

- **Type:** Event
- **ID:** `STH_dominion_story.302`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.302](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.302)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Apocalypse Rising (text key `STH_dominion_story.302.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Greetings \[Root.GetLeaderTitle\] \[Root.GetLeaderName\] from your neighbours in the Gamma Quadrant. We offer hearty greetings and respect from the Dominion, as you maybe aware our valued friends the Cardassians have recently been attacked without provocation and have asked us to speak with \[cardassian_dom_enemy.GetName\] to help resolve any animosity. All we request is access via your territory and should you like an invitation to join our mighty family.

## Description variant 2 of 4

Greetings \[Root.GetLeaderTitle\] \[Root.GetLeaderName\] from your neighbours in the Gamma Quadrant. We offer hearty greetings and respect from the Dominion, as you maybe aware our valued friends the Cardassians have recently been attacked without provocation and have asked us to speak with \[cardassian_dom_enemy.GetName\] to help resolve any animosity, we are sure an empire as powerful as yourselves can appreciate the damage done to the Cardassian pride. All we request is free access via your territory and should you like what you see in the Dominion, you are welcome to apply to join our ranks.

## Description variant 3 of 4

Greetings \[Root.GetLeaderTitle\] \[Root.GetLeaderName\] from your neighbours in the Gamma Quadrant. We offer hearty greetings and respect from the Dominion and offer a warm hand of friendship to the United Federation of Planets, as you maybe aware our valued friends the Cardassians have recently been attacked without provocation and have asked us to speak with \[cardassian_dom_enemy.GetName\] to help resolve any animosity, we are sure an empire as powerful as yourselves can appreciate the damage done to the Cardassian pride.

All we request is free access via your territory and should you like what you see in the Dominion, you are welcome to apply to join our ranks.

## Description variant 4 of 4

Greetings to our Cardassian members, we are ready to being our offensive against \[cardassian_dom_enemy.GetName\], we are pleased that you have already secured access via the wormhole in the Bajoran system. Our forces will arrive shortly.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this globally as target *"quadrant_invasion_gatekeeper"*
- Set global flag *"the_dominion_war_arc"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_dom_enemy"* is set
  - Remember this globally as target *"cardassian_dom_enemy"*

## Options (6)

1. What do you want from us Vorta?
2. What are your plans for \[cardassian_dom_enemy.GetName\]?
3. Safe passage?
4. We shall join the Dominion.
5. We shall grant safe passage.
6. You are not welcome in our space.

## Option 1 of 6: What do you want from us Vorta?

Button text key: `STH_dominion_story.302.a`

### Effects

- **Response text:** All we ask for is safe passage for a few envoy ships. Our intent is peaceful.
- *Dialog only - no gameplay effects*

## Option 2 of 6: What are your plans for \[cardassian_dom_enemy.GetName\]?

Button text key: `STH_dominion_story.302.b`

### Effects

- **Response text:** We mean to only bring peace... these battleships are peacekeeping ships. We promise.
- *Dialog only - no gameplay effects*

## Option 3 of 6: Safe passage?

Button text key: `STH_dominion_story.302.c`

### Effects

- **Response text:** Yes, we need access to aid our poor Cardassian fellows out.
- *Dialog only - no gameplay effects*

## Option 4 of 6: We shall join the Dominion.

Button text key: `STH_dominion_story.302.d`

### Effects

- Set country flag *"dominion_recruit"* (100 days)
- **Response text:** You would be a most welcomed member of the Dominion.
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_story.303](https://www.stnewhorizons.org/ai/events/STH_dominion_story.303.md) after 4 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **Blocked** if
  - **The owner:**
    - Country flag *"united_federation_of_planets"* is set
- **Less likely (x0.1)** if
  - **The owner:**
    - Has civic **Warriors of Kahless** OR Has **Fanatic Militarist** ethic OR Has **Militarist** ethic OR Has **Fanatic Authoritarian** ethic

### Triggers events

- [\[quadrant_invasion_gatekeeper.GetName\] joins the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.303.md) (`STH_dominion_story.303`)

### Flags set

`dominion_recruit`

## Option 5 of 6: We shall grant safe passage.

Button text key: `STH_dominion_story.302.e`

### Effects

- **Response text:** You will not regret this decision.
- Set country flag *"quadrant_invasion_gatekeeper_access_granted"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_story.305](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) after 4 days
- **Set Closed Borders:**
  - Who: Event Target:The Dominion
  - Status: **no**
  - +2000 Forced

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- Factor 1 if
  - **The owner:**
    - Country flag *"bajoran_republic"* is set
- **Less likely (x0.5)** if
  - **The owner:**
    - Has civic **Warriors of Kahless** OR Has **Fanatic Militarist** ethic OR Has **Militarist** ethic OR Has **Fanatic Authoritarian** ethic
- **More likely (x3)** if
  - **The owner:**
    - **For any rival where:**
      - Country flag *"cardassian_dom_enemy"* is set
- **More likely (x2)** if
  - **The owner:**
    - Has civic **Warriors of Kahless** OR Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic OR Has **Materialist** ethic

### Triggers events

- [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`)

### Flags set

`quadrant_invasion_gatekeeper_access_granted`

## Option 6 of 6: You are not welcome in our space.

Button text key: `STH_dominion_story.302.f`

### Effects

- **Response text:** You will regret this rash action.
- Set country flag *"quadrant_invasion_gatekeeper_access_denied"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_story.308](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) after 4 days
  - Apply opinion modifier *"opinion_threat_order"* towards Target "quadrant invasion gatekeeper"
  - Apply opinion modifier *"opinion_threat_order"* towards Target "cardassian dom enemy"
- **Set Closed Borders:**
  - Who: Event Target:The Dominion
  - Status: **yes**
  - +2000 Forced

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- Factor 1 if
  - **The owner:**
    - Country flag *"bajoran_republic"* is set
- **Less likely (x0.5)** if
  - **The owner:**
    - Has civic **Warriors of Kahless** OR Has **Fanatic Militarist** ethic OR Has **Militarist** ethic OR Has **Fanatic Authoritarian** ethic
- **More likely (x5)** if
  - **The owner:**
    - **For any federation ally where:**
      - Country flag *"cardassian_dom_enemy"* is set
- **More likely (x2)** if
  - **The owner:**
    - Has civic **Warriors of Kahless** OR Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic OR Has **Materialist** ethic

### Triggers events

- [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`)

### Flags set

`quadrant_invasion_gatekeeper_access_denied`

## Triggered By (1)

Events that fire this event:

- [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.301.md) (`STH_dominion_story.301`) - via option 1 "Approach \[bajor_independant.GetName\].", option 2 "Approach \[bajor_overlord_owned.GetName\].", option 3 "Approach the Federation.", option 4 "Approach the Federation.", option 5 "Prepare the assault.", option 6 "Approach the Federation."

## Triggers (3)

Events this event fires:

- [\[quadrant_invasion_gatekeeper.GetName\] joins the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.303.md) (`STH_dominion_story.303`) - from option 4
- [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`) - from option 5
- [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`) - from option 6

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 11: [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) (`STH_dominion_story.302`) <- **this event**

## Flags set by this event

`dominion_recruit`, `quadrant_invasion_gatekeeper_access_denied`, `quadrant_invasion_gatekeeper_access_granted`, `the_dominion_war_arc`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
