# The Humans

- **Type:** Event
- **ID:** `STH_qpedia.10`
- **Listed in:** [Events > STH_qpedia](https://www.stnewhorizons.org/ai/events/groups/sth-qpedia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.10](https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_qpedia` (faction: q, category: misc, 15 events)
- **Title:** The Humans (text key `STH_qpedia.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q_guide.txt`

## Description

I had a bet with my good pal Jean-Luc about how long it would take for a question on his precious Federation of Planets would take to come in .

The UFP has some of the mods most exciting and oldest mechanics and once you get used to them you'll be Federating the galaxy in no time, just like the Borg... but with a nicer smile!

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

## Options (8)

1. Federation Member Worlds.
2. The Federation Council.
3. Can I talk to the council at any time?
4. How do I form the Federation?
5. Ships of the Line.
6. Flagships.
7. Legend Ships.
8. Back.

## Option 1 of 8: Federation Member Worlds.

Button text key: `STH_qpedia.10.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Your Federation may be a state in its own right, but the homeworlds of your members are governed by their own politicians. Member Worlds will organise their own local defence forces, and contribute to the Federation budget. They may even be able to contribute unique technologies through the Federation Council. Just don't expect to be deciding what \[member_world_1.GetSpeciesName\] school children eat for lunch.

## Option 2 of 8: The Federation Council.

Button text key: `STH_qpedia.10.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Every other year your Federation Council will sit in session. Frankly I find the whole process to be utterly boring, but to someone of lesser potential such as yourself the outcome may end up being very useful. The Council allows you to stick your nose into your neighbours' affairs, either by inviting them into your little club, or praising or condemning their behaviour. You can also consult with your science advisors to boost research or fund projects from your Member Worlds.

## Option 3 of 8: Can I talk to the council at any time?

Button text key: `STH_qpedia.10.c`

### Effects

- **Response text:** As of our 3.6 update, you can now talk to the Federation Council and access some unique mechanics via the UFP Council.
- ***Behind the scenes:***
  - Trigger event [STH_qpedia.11](https://www.stnewhorizons.org/ai/events/STH_qpedia.11.md)

### Triggers events

- [Starbase One](https://www.stnewhorizons.org/ai/events/STH_qpedia.11.md) (`STH_qpedia.11`)

## Option 4 of 8: How do I form the Federation?

Button text key: `STH_qpedia.10.d`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Federation will form via an event that spawns after 15 in-game years if you meet the following conditions... You are playing as one of the 4 Federation Founders (Earth, Vulcan, Tellar or the Andorians) and are in an alliance with at least 3 of those empires. All of these empires must be at peace with no ongoing crisis, such as the Vulcan civil war, Demons, or Xindi Events. An event called the Babel Conference can also take place to help if the Founders are on bad terms with each other!

## Option 5 of 8: Ships of the Line.

Button text key: `STH_qpedia.10.e`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Ships of the Line is a unique tradition tree for the UFP (which will eventually come to more empires), it grants access to options for extra ships outside of the core fleet. These ships may offer unique perks, or simply a new aesthetic and are selected from canon and some non-canon choices that the Devs just really like. Each branch unlocks when you reach the ingame era corresponding to the group of ships (ENT, DIS, TOS, TMP, TNG/TNG+) once unlocked you can make the research available via the Science Station Menu it will then be researchable as an option via the research menu. Certain refit designs require the original ship to be available before it can be used (such as the Spokane refit for the Curry Class, or the Vigilant refit for the Defiant) and the designs will not appear in the Science Station research menu until you enter the correct time period to avoid issues with outfitting them with the correct tech. Once all branches of this tree are unlocked a unique accession perk is available with some very special end-game ships! Dev Note: These ships are entirely optional and are there to add some extra flavour to the game, this means they are not strictly aligned with the core fleet.

## Option 6 of 8: Flagships.

Button text key: `STH_qpedia.10.f`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** What would a Star Trek game be without the Enterprise? These very special ships are buildable from the Utopia Planitia shipyards Megastructure, and lets you add the NCC-1701 - NCC-1701-F into your game. Each new version of the Enterprise unlocks as you unlock the tech that also unlocks the regular version of the class and a nice pop-up should let you know when a new design is available. Flagships come in two options Science Version or Military Version (except the Ent-F which is only available as a Military Flagship). The Science Version is a unique science ship, which means it can survey systems, but also comes equipped with impressive firepower. As with all science vessels, they cannot join fleets and require a scientist to lead them. MIlitary Flagships are very powerful, but regular warships, come with special modifiers that make them deadly in combat. Be careful though, using these ships comes with a risk, should your flagship be destroyed you must wait until the next class version is available... no do-overs here! In order to build the next version of the Enterprise, make sure the tech is available and the class exists in the ship designer, and you no longer have the older version active in your fleet (except the NX-01, this ship does not count as part of the 1701 family ... you can keep it!).

## Option 7 of 8: Legend Ships.

Button text key: `STH_qpedia.10.g`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Buildable from Utopia Planitia Megastructure these ships represent some of the more famous ships in Star Trek lore, they are formidable ships and add a bit of extra Trek flavour to the game! Some even come with unique missions... watch out for those badlands USS Voyager!

## Option 8 of 8: Back.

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

## Triggered By (3)

Events that fire this event:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`) - via option 3 "United Earth and the Federation."
- [Starbase One](https://www.stnewhorizons.org/ai/events/STH_qpedia.11.md) (`STH_qpedia.11`) - via option 3 "Back."
- [Starbase One](https://www.stnewhorizons.org/ai/events/STH_qpedia.12.md) (`STH_qpedia.12`) - via option 1 "Thank you Q."

## Triggers (2)

Events this event fires:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`) - from option 8
- [Starbase One](https://www.stnewhorizons.org/ai/events/STH_qpedia.11.md) (`STH_qpedia.11`) - from option 3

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
- depth 10: [The Humans](https://www.stnewhorizons.org/ai/events/STH_qpedia.10.md) (`STH_qpedia.10`) <- **this event**

## Flags set by this event

`fixPortrait`, `q_start_dummy`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
