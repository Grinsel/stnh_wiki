# Advance Diplomacy Menu

- **Type:** Event
- **ID:** `STH_policy.999`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.999](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.999)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Advance Diplomacy Menu (text key `STH_policy.999.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Welcome to the Advance Diplomacy Menu, from here you can interact with your agencies, and special contacts and engage in the galactic policy options from a single screen.

As you establish new agencies or special vassals they will be added to this menu.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Not:** Country flag *"advanced_diplomacy_engaged"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - Remember this as target *"adv_dip_envoy_leader"*
- Set country flag *"advanced_diplomacy_engaged"*

## Options (22)

1. Access the knowledge of the Q.
2. Galactic Politics Menu.
3. Speak to the Q.
4. Federation Council Menu.
5. Starfleet Naval Museum Menu.
6. Terran Naval Museum Menu.
7. Confederation Naval Museum Menu.
8. Klingon War Museum Menu.
9. Romulan Navy Museum Menu.
10. Trill Symbiosis Commission Menu.
11. Science Institute Menu.
12. Klingon Science Institute Menu.
13. Romulan Science Institute Menu.
14. Dominion Science Institute Menu.
15. Utopia Planitia Menu.
16. 32nd Century Starfleet.
17. Interspecies Medical Exchange Menu.
18. Expeditions Menu.
19. De-Assimilation Menu.
20. Advanced country data logging options.
21. Coalition Outreach.
22. Exit

## Option 1 of 22: Access the knowledge of the Q.

Button text key: `sth_start.1001.qpedia`

**Tooltip:** *Access the mod Q-tips and specifically created guide articles to help you navigate the STNH experience. Dev Note: These guides are a continued WIP, for more information join us in our Discord server or check our FAQs. Are we missing something, feel free to have a go at writing it and send it to us.* (key `sth_start.1001.qpedia.tooltip`)

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_qpedia.1](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`)

## Option 2 of 22: Galactic Politics Menu.

Button text key: `STH_policy.999.a`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_policy.10](https://www.stnewhorizons.org/ai/events/STH_policy.10.md)

### Triggers events

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)

## Option 3 of 22: Speak to the Q.

Button text key: `STH_policy.999.q`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 4 of 22: Federation Council Menu.

Button text key: `STH_policy.999.b`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"federation_council_country"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_federation_council.102](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md)

### Triggers events

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)

## Option 5 of 22: Starfleet Naval Museum Menu.

Button text key: `STH_policy.999.c`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"starfleet_naval_museum_country"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 6 of 22: Terran Naval Museum Menu.

Button text key: `STH_policy.999.d`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"terran_naval_museum_country"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 7 of 22: Confederation Naval Museum Menu.

Button text key: `STH_policy.999.e`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"confederation_naval_museum_country"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 8 of 22: Klingon War Museum Menu.

Button text key: `STH_policy.999.f`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"klingon_war_museum_country"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1100](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md)

### Triggers events

- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`)

## Option 9 of 22: Romulan Navy Museum Menu.

Button text key: `STH_policy.999.g`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"praetorian_naval_museum_country"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1200](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md)

### Triggers events

- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`)

## Option 10 of 22: Trill Symbiosis Commission Menu.

Button text key: `STH_policy.999.trill`

### Shows if

The option is only shown if:

- **For any relation where:**
  - Country flag *"trill_symbiosis_commission"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_trill_mechanics.9](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md)

### Triggers events

- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`)

## Option 11 of 22: Science Institute Menu.

Button text key: `STH_policy.999.fsci`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"starfleet_science_country"* is set OR Country flag *"terran_science_country"* is set OR Country flag *"confederation_science_country"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_science.10](https://www.stnewhorizons.org/ai/events/STH_science.10.md)

### Triggers events

- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`)

## Option 12 of 22: Klingon Science Institute Menu.

Button text key: `STH_policy.999.ksci`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"klingon_science_country"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_science.1010](https://www.stnewhorizons.org/ai/events/STH_science.1010.md)

### Triggers events

- [Klingon War and Science Facility](https://www.stnewhorizons.org/ai/events/STH_science.1010.md) (`STH_science.1010`)

## Option 13 of 22: Romulan Science Institute Menu.

Button text key: `STH_policy.999.rsci`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"romulan_science_country"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_science.1010](https://www.stnewhorizons.org/ai/events/STH_science.1010.md)

### Triggers events

- [Klingon War and Science Facility](https://www.stnewhorizons.org/ai/events/STH_science.1010.md) (`STH_science.1010`)

## Option 14 of 22: Dominion Science Institute Menu.

Button text key: `STH_policy.999.dsci`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"dominion_science_country"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_science.3020](https://www.stnewhorizons.org/ai/events/STH_science.3020.md)

### Triggers events

- [Dominion Sciences](https://www.stnewhorizons.org/ai/events/STH_science.3020.md) (`STH_science.3020`)

## Option 15 of 22: Utopia Planitia Menu.

Button text key: `STH_policy.999.futopia`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"confederation_utopia_planitia"* is set OR Country flag *"starfleet_utopia_planetia_country"* is set OR Country flag *"terran_utopia_planetia_country"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.10](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md)

### Triggers events

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)

## Option 16 of 22: 32nd Century Starfleet.

Button text key: `STH_policy.999.fdisco`

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"32"* is set
  - `_united_federation_of_planets = true`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_agency.201](https://www.stnewhorizons.org/ai/events/STH_agency.201.md)

### Triggers events

- [32nd Century Starfleet Outpost](https://www.stnewhorizons.org/ai/events/STH_agency.201.md) (`STH_agency.201`)

## Option 17 of 22: Interspecies Medical Exchange Menu.

Button text key: `STH_policy.999.ime`

### Shows if

The option is only shown if:

- Country flag *"IME_member"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_agency.50](https://www.stnewhorizons.org/ai/events/STH_agency.50.md)

### Triggers events

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`)

## Option 18 of 22: Expeditions Menu.

Button text key: `STH_policy.999.exp`

### Shows if

The option is only shown if:

- Has Expedition Events: **yes**

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_policy.80](https://www.stnewhorizons.org/ai/events/STH_policy.80.md)

### Triggers events

- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`)

## Option 19 of 22: De-Assimilation Menu.

Button text key: `STH_policy.999.deassim`

**Tooltip:** *Check and manage any assimilated pops within your empire.* (key `STH_policy.999.deassim.tooltip`)

### Shows if

The option is only shown if:

- Is not an Assimilator

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_policy.80](https://www.stnewhorizons.org/ai/events/STH_policy.80.md)

### Triggers events

- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`)

## Option 20 of 22: Advanced country data logging options.

Button text key: `STH_policy.999.gamelogging`

**Tooltip:** *Allows developers and testers to select and deselect extra country data logging on and off for game.log.* (key `STH_policy.999.gamelogging.tooltip`)

### Shows if

The option is only shown if:

- Is player-controlled
- Is Multiplayer: **no**

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_policy.100](https://www.stnewhorizons.org/ai/events/STH_policy.100.md)

### Triggers events

- [Country game stats logging options](https://www.stnewhorizons.org/ai/events/STH_policy.100.md) (`STH_policy.100`)

## Option 21 of 22: Coalition Outreach.

Button text key: `STH_policy.999.coalition_outreach`

**Tooltip:** *Review known Coalition members and attempt to draw one away from their current bloc.* (key `STH_policy.999.coalition_outreach.tooltip`)

### Requires

The option can only be picked if:

- **For any country where:**
  - Is a normal country
  - Is not an Assimilator
  - Is independent
  - Has communications with The root scope
  - Has Federation: **yes**
  - Is not federation leader
  - Is at peace
  - **Not:** Is the same as The root scope
  - **Not:** Is In Federation With: Root
  - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set

### Shows if

The option is only shown if:

- Has adopted tradition **Politicking**
- Is not an Assimilator
- Is independent
- Is at peace

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_policy.110](https://www.stnewhorizons.org/ai/events/STH_policy.110.md)

### Triggers events

- [Coalition Realignment](https://www.stnewhorizons.org/ai/events/STH_policy.110.md) (`STH_policy.110`)

## Option 22 of 22: Exit

Button text key: `EXIT`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"advanced_diplomacy_engaged"*

## Triggered By (4)

Events that fire this event:

- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`) - via option 9 "Back"
- [Assimilated Pops](https://www.stnewhorizons.org/ai/events/STH_policy.90.md) (`STH_policy.90`) - via option 2 "Back"
- [Country game stats logging options](https://www.stnewhorizons.org/ai/events/STH_policy.100.md) (`STH_policy.100`) - via option 6 "Back"
- [Coalition Realignment](https://www.stnewhorizons.org/ai/events/STH_policy.110.md) (`STH_policy.110`) - via option 7 "Back."

## Triggers (17)

Events this event fires:

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`) - from option 17
- [32nd Century Starfleet Outpost](https://www.stnewhorizons.org/ai/events/STH_agency.201.md) (`STH_agency.201`) - from option 16
- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - from option 4
- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 5, option 6, option 7
- [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`) - from option 8
- [Praetorian Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1200.md) (`STH_naval_museum.1200`) - from option 9
- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - from option 2
- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`) - from option 18, option 19
- [Country game stats logging options](https://www.stnewhorizons.org/ai/events/STH_policy.100.md) (`STH_policy.100`) - from option 20
- [Coalition Realignment](https://www.stnewhorizons.org/ai/events/STH_policy.110.md) (`STH_policy.110`) - from option 21
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`) - from option 1
- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`) - from option 11
- [Klingon War and Science Facility](https://www.stnewhorizons.org/ai/events/STH_science.1010.md) (`STH_science.1010`) - from option 12, option 13
- [Dominion Sciences](https://www.stnewhorizons.org/ai/events/STH_science.3020.md) (`STH_science.3020`) - from option 14
- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) - from option 15
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - from option 3
- [Trill Symbiosis Commission](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.9.md) (`STH_trill_mechanics.9`) - from option 10

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) <- **this event**

## Flags set by this event

`advanced_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
