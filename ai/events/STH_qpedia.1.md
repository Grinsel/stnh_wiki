# The Q Continuum

- **Type:** Event
- **ID:** `STH_qpedia.1`
- **Listed in:** [Events > STH_qpedia](https://www.stnewhorizons.org/ai/events/groups/sth-qpedia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.1](https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_qpedia` (faction: q, category: misc, 15 events)
- **Title:** The Q Continuum (text key `STH_qpedia.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q_guide.txt`

## Description

Ah, so you have seen sense and have come to your favorite omnipotent being, Uncle Q for help?

Well you are in the right place, I know all there is to know about everything, especially the STNH modiverse. Have a look at the list of questions below, the list will be continuously updated and of course feel free to let the Qs know if something is missing.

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

## Options (19)

1. What can I find here?
2. Can I find articles on specific Empires?
3. United Earth and the Federation.
4. The Klingon Empire.
5. The Romulan Star Empire.
6. The Borg Collective.
7. The Undine.
8. The Dominion.
9. Planet Sectors.
10. Planet Classes.
11. Locked out systems.
12. What DLC do I need?
13. The Science Station Mechanism.
14. Cloaking.
15. Cloaking Detection.
16. The Pre-TNG start.
17. War.
18. Back.
19. Close

## Option 1 of 19: What can I find here?

Button text key: `STH_qpedia.1.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** You'll find a collection of important Q-tips... yes the ones you probably muted and selectively written articles on the how to play STNH.

## Option 2 of 19: Can I find articles on specific Empires?

Button text key: `STH_qpedia.1.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Of course! We aim to cover all the unique mechanics.

## Option 3 of 19: United Earth and the Federation.

Button text key: `STH_qpedia.1.ufp`

### Effects

- **Response text:** Ahh yes.... Picard said you might be interested in this one. Come this way for all the info you could want on everyone's favorite goody-goodies!
- ***Behind the scenes:***
  - Trigger event [STH_qpedia.10](https://www.stnewhorizons.org/ai/events/STH_qpedia.10.md)

### Triggers events

- [The Humans](https://www.stnewhorizons.org/ai/events/STH_qpedia.10.md) (`STH_qpedia.10`)

## Option 4 of 19: The Klingon Empire.

Button text key: `STH_qpedia.1.kdf`

### Effects

- **Response text:** Qapla', headbutt and all that Klingony stuff... yes yes honour blah blah...come this way for more info...
- ***Behind the scenes:***
  - Trigger event [STH_qpedia.50](https://www.stnewhorizons.org/ai/events/STH_qpedia.50.md)

### Triggers events

- [The Klingon Empire](https://www.stnewhorizons.org/ai/events/STH_qpedia.50.md) (`STH_qpedia.50`)

## Option 5 of 19: The Romulan Star Empire.

Button text key: `STH_qpedia.1.rom`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_qpedia.90](https://www.stnewhorizons.org/ai/events/STH_qpedia.90.md)

### Triggers events

- [The Romulan Star Empire](https://www.stnewhorizons.org/ai/events/STH_qpedia.90.md) (`STH_qpedia.90`)

## Option 6 of 19: The Borg Collective.

Button text key: `STH_qpedia.1.borg`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_qpedia.100](https://www.stnewhorizons.org/ai/events/STH_qpedia.100.md)

### Triggers events

- [The Borg Collective](https://www.stnewhorizons.org/ai/events/STH_qpedia.100.md) (`STH_qpedia.100`)

## Option 7 of 19: The Undine.

Button text key: `STH_qpedia.1.undine`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_qpedia.200](https://www.stnewhorizons.org/ai/events/STH_qpedia.200.md)

### Triggers events

- [The Undine](https://www.stnewhorizons.org/ai/events/STH_qpedia.200.md) (`STH_qpedia.200`)

## Option 8 of 19: The Dominion.

Button text key: `STH_qpedia.1.dom`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_qpedia.300](https://www.stnewhorizons.org/ai/events/STH_qpedia.300.md)

### Triggers events

- [The Dominion](https://www.stnewhorizons.org/ai/events/STH_qpedia.300.md) (`STH_qpedia.300`)

## Option 9 of 19: Planet Sectors.

Button text key: `STH_qpedia.1.c`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Unless you want to get up to your ears in micromanaging every aspect of your little space empire, creating sectors is advisable. You can do this by first going to your homeworld and creating your first sector from there, by choosing the Create New Sector option. After which you are free to create new sectors from planets of your own choosing. Provided of course that they are more than 4 jumps away from your first sector. And once you have painstakingly got your new sector set, you can choose a focus for it from the Planets and Sectors menu, after which your sector will valiantly try to follow it, as long as it has resources of course. You can even point a leader for your sector to oversee the dirty work being done there. So that you don\`t have to. Simple really.

## Option 10 of 19: Planet Classes.

Button text key: `STH_qpedia.1.d`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** You strange beings with your mewling cries over finding a livable part of the galaxy to live. Don't you know how rare it is to find a world just like your own? Well now you can complain that a planet is either too hot, too wet, or too cold for your needs. I'm sure if you are from a cold world that you aren't too bothered about whether it's glacial or arctic. Likewise, someone from a hot world isn't going to worry about whether the desert has oases within it, or just scorched rock. That means habitable colonisable worlds are now categorised into Torrid, Wet, Polar or if you're a crystalline-based lifeform and want to be special, Demon whilst maintaining their uniqueness.

## Option 11 of 19: Locked out systems.

Button text key: `STH_qpedia.1.e`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Well, well... the human desire to have what is not allowed. You may be aware that there are now certain systems that you may want to own, but are unable to build an outpost in them. There are now two new types of systems which you cannot own. The 1st type are environmental systems, such as certain black holes, nebulas, or hazard systems, these are designed to split up the map for gameplay reasons. The second type called event systems, are added for event purposes and may serve a story purpose at a later stage.

## Option 12 of 19: What DLC do I need?

Button text key: `STH_qpedia.1.f`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** First Contacts: The Romulans, Klingons, Suliban and other races have access to the Vanilla cloaking mechanic. Nemesis: The Nemesis DLC adds a few additional base game espionage operations to the game. Utopia: Advanced slavery options added, included Remans added as battle thralls, unique slavery options for the Orion, Breen. Synthetic Dawn: Two new races added to the game, the Cravic and the Pralor become playable. MegaCorp: The Orion & Ferengi are converted to megacorp empires with all the unique associated features. Apocalypse: Planet Killer ships added to the game for the Undine, Scimitar, Xindi & Krenim. Federations: Unlocks the federation types included in this DLC. Note this doesn't impact the formation of the UFP. Aquatics: The Chelarians have been added as a playable race and the Selkie are included as a warp-capable primitive. Toxoids: The Malons start with the relentless industrialists civic.

## Option 13 of 19: The Science Station Mechanism.

Button text key: `STH_qpedia.1.g`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Available to: United Federation of Planets, Klingon Empire, The Dominion & Romulans. The science station, known in lore as Jupiter Station is a unique Federation megastructure that provides access to unique research options and scientist leaders. It is buildable once you have unlocked Advanced Scientific Method and must be built via a constructor from the megastructure build menu over a gas giant. Once built you can contact the science department either via the main contacts menu or by clicking on the science station's country flag icon (the same way you would contact another empire). From here you can view the unique techs that are researchable, unique leaders, and if you are playing the Federation the Member World's unique technologies. Dev Note: Ship-of-the-line techs can be unlocked via the unique tech research option.

## Option 14 of 19: Cloaking.

Button text key: `STH_qpedia.1.h`

### Shows if

The option is only shown if:

- Has First Contact Dlc: **yes**

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Recent advances in Field Manipulation research have led to the invention of Cloaking Devices. These power-intensive components allow for the selective bending of light (and other forms of energy) to render a starship or other object completely invisible to the electromagnetic spectrum and most sensors, allowing our science and military vessels to hide from conventional sensors. However, these cloaking fields will negatively affect Base Ship Speed, Hyper Jump Charge Time and Shield Hit Points while active. Cloaked ships that remain undetected can ignore Closed Borders. While Cloaked, our Science Ships will be capable of conducting Active Reconnaissance on foreign colonies, increasing the Intel we gain on other empires.

## Option 15 of 19: Cloaking Detection.

Button text key: `STH_qpedia.1.i`

### Shows if

The option is only shown if:

- Has First Contact Dlc: **yes**

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Recent advances in Computing research have led to the invention of Starbase buildings capable of detecting cloaked ships. Installing these high-powered external sensors on our Starbases will grant the ability to detect Cloaked fleets. The sensitivity of these scanners can be increased by researching the next level scanner or building multiple scanners on a Starbase. With further research, we should be able to use Science Ships to further increase boost these detection capabilities. The range of these devices is limited by the starbase's Sensor Range.

## Option 16 of 19: The Pre-TNG start.

Button text key: `STH_qpedia.1.pre`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Missing the good-old Jean-Luc are we? Well no worries. By using the Pre-TNG start you will be transported straight to year 2300 and so are much much closer to your hero. Here is what you need to know about it: To get the proper start date in 2300 you need to have the ST:NH TNG Era Start submod on. As without it the start date will be 2150. For the Pre-TNG and Pre-TNG-Mirror starts only use maps that have those Pre-TNG and Pre-TNG-Mirror words in their title. If you want to play as the Federation on the Pre-TNG maps select the empire United Federation of Planets (2300s), do not use the regular United Earth or the other 2150 Federation founding empires. For Pre-TNG mirror maps use the empire Terran Rebelion (2300s) if you want to play as humans, the United Federation of Planets does not exist here. Other unique selections for these maps are the Klingon-Cardassian alliance (2300s) and Republic of Hope (2300s).

## Option 17 of 19: War.

Button text key: `STH_qpedia.1.j`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_qpedia.70](https://www.stnewhorizons.org/ai/events/STH_qpedia.70.md)

### Triggers events

- [War! What is it good for?](https://www.stnewhorizons.org/ai/events/STH_qpedia.70.md) (`STH_qpedia.70`)

## Option 18 of 19: Back.

Button text key: `STH_qpedia.1.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 19 of 19: Close

Button text key: `CLOSE`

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

## Triggered By (10)

Events that fire this event:

- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 1 "Access the knowledge of the Q."
- [The Humans](https://www.stnewhorizons.org/ai/events/STH_qpedia.10.md) (`STH_qpedia.10`) - via option 8 "Back."
- [The Federation Council](https://www.stnewhorizons.org/ai/events/STH_qpedia.13.md) (`STH_qpedia.13`) - via option 3 "Back."
- [The Klingon Empire](https://www.stnewhorizons.org/ai/events/STH_qpedia.50.md) (`STH_qpedia.50`) - via option 3 "Back."
- [War! What is it good for?](https://www.stnewhorizons.org/ai/events/STH_qpedia.70.md) (`STH_qpedia.70`) - via option 5 "Back."
- [The Romulan Star Empire](https://www.stnewhorizons.org/ai/events/STH_qpedia.90.md) (`STH_qpedia.90`) - via option 2 "Back."
- [The Borg Collective](https://www.stnewhorizons.org/ai/events/STH_qpedia.100.md) (`STH_qpedia.100`) - via option 6 "Back."
- [The Undine](https://www.stnewhorizons.org/ai/events/STH_qpedia.200.md) (`STH_qpedia.200`) - via option 4 "Back."
- [The Dominion](https://www.stnewhorizons.org/ai/events/STH_qpedia.300.md) (`STH_qpedia.300`) - via option 4 "Back."
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - via option 34 "Access the knowledge of the Q."

## Triggers (8)

Events this event fires:

- [The Humans](https://www.stnewhorizons.org/ai/events/STH_qpedia.10.md) (`STH_qpedia.10`) - from option 3
- [The Klingon Empire](https://www.stnewhorizons.org/ai/events/STH_qpedia.50.md) (`STH_qpedia.50`) - from option 4
- [War! What is it good for?](https://www.stnewhorizons.org/ai/events/STH_qpedia.70.md) (`STH_qpedia.70`) - from option 17
- [The Romulan Star Empire](https://www.stnewhorizons.org/ai/events/STH_qpedia.90.md) (`STH_qpedia.90`) - from option 5
- [The Borg Collective](https://www.stnewhorizons.org/ai/events/STH_qpedia.100.md) (`STH_qpedia.100`) - from option 6
- [The Undine](https://www.stnewhorizons.org/ai/events/STH_qpedia.200.md) (`STH_qpedia.200`) - from option 7
- [The Dominion](https://www.stnewhorizons.org/ai/events/STH_qpedia.300.md) (`STH_qpedia.300`) - from option 8
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - from option 18

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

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
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`) <- **this event**

## Flags set by this event

`fixPortrait`, `q_start_dummy`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
