# War! What is it good for?

- **Type:** Event
- **ID:** `STH_qpedia.70`
- **Listed in:** [Events > STH_qpedia](https://www.stnewhorizons.org/ai/events/groups/sth-qpedia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.70](https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.70)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_qpedia` (faction: q, category: misc, 15 events)
- **Title:** War! What is it good for? (text key `STH_qpedia.70.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q_guide.txt`

## Description

War... what is it good for? Well as it turns out, it's good for rather a lot. Whether you want to take some territory, defend yourself, or those many human words you have just don't seem as much fun as firing a torpedo at a helpless hull. Here you can find enough bits of info on war to make Sun Tzu want to write a second book.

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

## Options (5)

1. How do Casus Belli Work?
2. Why can't I impose my ideology?
3. War Exhaustion.
4. War Exhaustion.
5. Back.

## Option 1 of 5: How do Casus Belli Work?

Button text key: `STH_qpedia.70.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_qpedia.71](https://www.stnewhorizons.org/ai/events/STH_qpedia.71.md)

### Triggers events

- [How do Casus Belli Work?](https://www.stnewhorizons.org/ai/events/STH_qpedia.71.md) (`STH_qpedia.71`)

## Option 2 of 5: Why can't I impose my ideology?

Button text key: `STH_qpedia.70.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Not every empire has the audacity to impose its ideals on other empires, pacifists in particular (and this included the Federation) like to think they are above such things. But I want to... I hear you shout, well you can all you need is the Righteous minds tradition in the Force of Will Then, ensure you have changed your war policy to include ideological wars and you can go on your merry way pushing your views on anyone who will listen and now those that don't.

## Option 3 of 5: War Exhaustion.

Button text key: `STH_qpedia.70.c`

### Shows if

The option is only shown if:

- Is an Assimilator empire

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** You Borg and your assimilating ways. You're almost as bad as the insipid Federation. You like to assimilate things, we all get it. Here's the catch - it's extremely costly on the Collective's resources to assimilate new lifeforms and bring them into harmony with the Collective, and this is simplified nice and easily for you in 'War Exhaustion'. When you capture, assimilate or harvest entire worlds, your war exhaustion will rise dramatically to simulate the discordance brought upon the Collective by the new minds. Be careful not to overtax yourselves, or else it could be early curtains for the Borg's dream of perfection. Lacy gentling wafting curtains. So stop every few worlds and have a little rest. You've all earnt it.

## Option 4 of 5: War Exhaustion.

Button text key: `STH_qpedia.70.c`

### Shows if

The option is only shown if:

- Is not an Assimilator

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Each side suffers War Exhaustion depending on how the war is progressing, which determines how willing they are to accept a peace agreement. If War Exhaustion reaches 100% for one side, the other side can enforce a Status Quo agreement. The results of all engagements that have so far been fought in the war can also be tracked here. Within STNH invading and capturing planets is the quickest way to increase war exhaustion, but can also be gained by destroying enemy fleets.

## Option 5 of 5: Back.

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

## Triggered By (2)

Events that fire this event:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`) - via option 17 "War."
- [How do Casus Belli Work?](https://www.stnewhorizons.org/ai/events/STH_qpedia.71.md) (`STH_qpedia.71`) - via option 8 "Back."

## Triggers (2)

Events this event fires:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`) - from option 5
- [How do Casus Belli Work?](https://www.stnewhorizons.org/ai/events/STH_qpedia.71.md) (`STH_qpedia.71`) - from option 1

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
- depth 10: [War! What is it good for?](https://www.stnewhorizons.org/ai/events/STH_qpedia.70.md) (`STH_qpedia.70`) <- **this event**

## Flags set by this event

`fixPortrait`, `q_start_dummy`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
