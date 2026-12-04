# The Dominion

- **Type:** Event
- **ID:** `STH_qpedia.300`
- **Listed in:** [Events > STH_qpedia](https://www.stnewhorizons.org/ai/events/groups/sth-qpedia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.300](https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_qpedia` (faction: q, category: misc, 15 events)
- **Title:** The Dominion (text key `STH_qpedia.300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q_guide.txt`

## Description

Ah the Dominion, a bunch of shape-shifters who can do cute little form tricks while playing as gods for those species that cannot. How cute. What do you want to know about them?

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**
- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is AI-controlled
  - Set country flag *"q_start_dummy"*
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:HumanSpecies
    - Name: Q
    - Gender: Male
    - +55 Set Age
    - +1 Skill
    - **Traits:**
      - Trait: Intellectual
    - **Effect:**
      - Change Leader Portrait: CharQ
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"the_q"*
  - **The newly created leader:**
    - Remember this as target *"the_q"*

## Options (4)

1. The Founder, Vorta and Jem'Hadar pops.
2. What is Ketracel-White?
3. What is a Dominion Member World?
4. Back.

## Option 1 of 4: The Founder, Vorta and Jem'Hadar pops.

Button text key: `STH_qpedia.300.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** As you may have noticed the Dominion has 3 different types of basic pops. The Founders also known as shape-shifters are the rulers of the Dominion. Considered as gods by the Vorta and Jem'Hadar the Founders mainly handle the most prestigious jobs in the Dominion. The Vorta act as commanders, administrators, scientists and diplomats for the Founders, utterly loyal to their will. The military arm of the Dominion is run by the Jem'Hadar, a genetically engineered race who are birthed and genetically modified to be perfect soldiers. Their loyalty is guaranteed by a drug called ketracel-white, which is their sole source of food and nourishment.

## Option 2 of 4: What is Ketracel-White?

Button text key: `STH_qpedia.300.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Ketracel-White is a special resource that provides sustenance to your Jem'Hadar pops. It is also a way the Dominion rulers, the Founders, ensure the loyalty of the fierce Jem'Hadar warriors. Ketracel-White can be produced in two ways. Either find a planet that you can build a Ketracel-White Refinery on or once you have researched the technology build a Synthetic Ketracel-White Refinery on a planet. Alternatively you can also look to buy some Ketracel-White from the Market.

## Option 3 of 4: What is a Dominion Member World?

Button text key: `STH_qpedia.300.c`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** A Dominion Member World is a special type of vassal for the Dominion. This vassal type will offer you some of its resources as well as a unique vassal specialization tree that offers new benefits after each level on the tree is reached. You can view this tree and the vassal in-general from Contacts and there Agreements. It can even help you defend the Dominion. But can I get more of these vassals, I hear you asking? Sure just select Expand the Dominion war goal when you declare war to your neighbour.

## Option 4 of 4: Back.

Button text key: `STH_qpedia.1.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_qpedia.1](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **Pick a random country:**
  - **Where:**
    - Country flag *"q_start_dummy"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"the_q"* is set
    - **Kill leader:**
      - Show Notification: **no**
  - Remove country flag *"q_start_dummy"*

## Triggered By (1)

Events that fire this event:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`) - via option 8 "The Dominion."

## Triggers (1)

Events this event fires:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`)
- depth 10: [The Dominion](https://www.stnewhorizons.org/ai/events/STH_qpedia.300.md) (`STH_qpedia.300`) <- **this event**

## Flags set by this event

`fixPortrait`, `q_start_dummy`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
