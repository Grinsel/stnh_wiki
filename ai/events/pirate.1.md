# The Birth of Space Piracy

- **Type:** Event
- **ID:** `pirate.1`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.1](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** The Birth of Space Piracy (text key `pirate.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pirate_system`
- **Picture:** `GFX_evt_pirate_armada` ([image](https://www.stnewhorizons.org/pictures/pirate_armada.webp))
- **Source file:** `pirate_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **If the following is true:**
  - Has origin **Storm Chasers**
- **Then do:**
  - Space pirates! Even the thought is a thrill, and a group calling themselves \[pirate_band.GetName\] have turned their sights on us. While we can respect their choice of lifestyle, the effect it's having on our trade networks is less ideal.
- **Otherwise, if:**
  - Has Spiritualist Government: **yes**
- **Then do:**
  - A large group of faithless criminals from \[Root.Capital.GetName\] have illegally converted a number of civilian starships into weapons of war. Operating on the fringes of our space, these heretics have started calling themselves the '\[pirate_band.GetName\]' and are responsible for several attacks against civilian shipping lanes. Their profane activities must not be allowed to continue!
- **Otherwise, if:**
  - Has Militarist Government: OR Has Government: Bandit Commune
- **Then do:**
  - Naval Intelligence has reported several attacks on civilian shipping in our space within the last several months. The perpetrators appear to be deserters and other renegade elements from \[Root.Capital.GetName\]. These criminals have put together a makeshift space fleet out of heavily modified civilian hulls, and they now call themselves the '\[pirate_band.GetName\]'. Although crude, their vessels are a clear threat that cannot be ignored.
- **Otherwise, if:**
  - Has Materialist Government: **yes**
- **Then do:**
  - Certain irrational and criminal elements of our society have left \[Root.Capital.GetName\] to seek an outlaw's life in the far reaches of space. In a display of surprising ingenuity, these brigands have heavily modified and weaponized a large number of civilian starships. Our civilian shipping lanes are now being raided by this improvised starfleet, which identifies itself only as the '\[pirate_band.GetName\]'. A prompt response is needed.
- **Otherwise, if:**
  - Has Pacifist Government: **yes**
- **Then do:**
  - Alarming reports are coming in from the frontiers of our space. Since we developed space travel, violent fringe groups on \[Root.Capital.GetName\] have departed our homeworld in increasing numbers, spurning the peaceful ways of our society. These misguided individuals call themselves the '\[pirate_band.GetName\]' and have converted several civilian vessels into warships. They now prey on civilian shipping as pirates, and their wanton attacks have led to many deaths. Drastic measures may be needed to protect our people.
- **Otherwise, if:**
  - **Any one of:**
    - Has Government: Despotic Empire
    - Has Government: Feudal Empire
    - Has Government: Constitutional Dictatorship
    - Has Government: Enlightened Monarchy
    - Has Government: Elective Monarchy
    - Has Government: Bandit Kingdom
- **Then do:**
  - Rebels and dissidents fleeing from \[Root.Capital.GetName\] have founded an outlaw space fleet at the fringes of our space by modifying several civilian vessels into warships. Calling themselves the '\[pirate_band.GetName\]', these terrorists are spreading chaos and fear along our civilian shipping lanes. Their lives have been rendered forfeit by the enormity of their crimes. Order must be restored, at any cost.
- **Otherwise, if:**
  - Has Government: Megacorporation OR Has Government: Plutocratic Oligarchy
- **Then do:**
  - Parasitic elements always flock to new markets, seeking to cut into profits at the expense of those doing honest business - space has proven no different. Several underground criminal organizations on \[Root.Capital.GetName\] have expanded their operations into space by converting a small fleet of civilian freighters into warships. The outlaws call themselves the '\[pirate_band.GetName\]' and their ships have started menacing the civilian shipping lanes. We should act quickly before the situation gets out of hand.
- **Otherwise, if:**
  - Has Government: Representative Democracy OR Has Government: Communal Parity
- **Then do:**
  - As civilian travel in space becomes more common place, several powerful criminal organizations on \[Root.Capital.GetName\] have sensed an opportunity to expand their operations. They have converted a number of civilian freighters into improvised warships, with which they raid civilian shipping lanes for booty. We know they call themselves the '\[pirate_band.GetName\]' and that they operate from some kind of hidden space facility. Every effort must be made to bring these criminals to justice.
- **Otherwise:**
  - A large group of faithless criminals from \[Root.Capital.GetName\] have illegally converted a number of civilian starships into weapons of war. Operating on the fringes of our space, these heretics have started calling themselves the '\[pirate_band.GetName\]' and are responsible for several attacks against civilian shipping lanes. Their profane activities must not be allowed to continue!
- **If the following is true:**
  - Has origin **Treasure Hunters**
  - Country flag *"met_captain_hoo"* is set
- **Then do:**
  - It is likely that the Black Needle has inspired this illicit activity, and may even be supporting these opportunistic privateers.

## Trigger Conditions

The event can only fire if:

- Is a normal country
- Years passed: more than 10
- **None of these:**
  - Country flag *"birth_of_piracy"* is set
  - Has **Gestalt Consciousness** ethic
- The capital planet exists
- **For any system within borders where:**
  - **Any System Planet:**
    - **Planet Resource Compare:**
      - Resource: Trade
      - Value: more than 1000

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"pirates_spawned"* (3600 days)
- Set country flag *"birth_of_piracy"*
- Set country flag *"pirate_encountered"*
- **The capital planet:**
  - Remember this as target *"capital"*
  - **The star system:**
    - Remember this as target *"capital_system"*
- Remember this as target *"pirate_target"*
- **Owner Species:**
  - Remember this as target *"owner_species"*
- **Random System Within Border:**
  - **Where:**
    - Is On Border: **yes**
  - **Random Neighbor System:**
    - **Where:**
      - Has no owner
    - Remember this as target *"pirate_system"*
    - Create Normal Pirate Country: **yes**
    - Create Pirate Fleet: **yes**

## Options (11)

1. The faithful shall prevail.
2. Alert all commands. Deploy the fleet.
3. These non-conformists will be dealt with.
4. We should be better than this.
5. Pirates. We don't need that scum.
6. The trade must flow.
7. They will be found.
8. They must be brought back into the fold.
9. Damned pirates...
10. Most unfortunate.
11. Scurvy dogs!

## Option 1 of 11: The faithful shall prevail.

Button text key: `pirate.2.a`

### Shows if

The option is only shown if:

- Has Spiritualist Government: **yes**
- **None of these:**
  - Has origin **Storm Chasers**
  - Has origin **Treasure Hunters** AND Has valid civic: **Letters of Marque**

## Option 2 of 11: Alert all commands. Deploy the fleet.

Button text key: `pirate.2.b`

### Shows if

The option is only shown if:

- Has Militarist Government: OR Has Government: Bandit Commune OR Has Government: Successor Khanate OR Has Government: Horde Successor State
- **None of these:**
  - Has origin **Storm Chasers**
  - Has origin **Treasure Hunters** AND Has valid civic: **Letters of Marque**

## Option 3 of 11: These non-conformists will be dealt with.

Button text key: `pirate.2.c`

### Shows if

The option is only shown if:

- Has Materialist Government: **yes**
- **None of these:**
  - Has origin **Storm Chasers**
  - Has origin **Treasure Hunters** AND Has valid civic: **Letters of Marque**

## Option 4 of 11: We should be better than this.

Button text key: `pirate.2.d`

### Shows if

The option is only shown if:

- Has Pacifist Government: **yes**
- **None of these:**
  - Has origin **Storm Chasers**
  - Has origin **Treasure Hunters** AND Has valid civic: **Letters of Marque**

## Option 5 of 11: Pirates. We don't need that scum.

Button text key: `pirate.2.e`

### Shows if

The option is only shown if:

- **Any one of:**
  - Has Government: Despotic Empire
  - Has Government: Feudal Empire
  - Has Government: Constitutional Dictatorship
  - Has Government: Enlightened Monarchy
  - Has Government: Elective Monarchy
  - Has Government: Bandit Kingdom
  - Has Purifier Government: **yes**
- **None of these:**
  - Has origin **Storm Chasers**
  - Has origin **Treasure Hunters** AND Has valid civic: **Letters of Marque**

## Option 6 of 11: The trade must flow.

Button text key: `pirate.2.f`

### Shows if

The option is only shown if:

- Has Government: Megacorporation OR Has Government: Plutocratic Oligarchy OR Has Government: Trade League OR Has Government: Worker Cooperative
- **None of these:**
  - Has origin **Storm Chasers**
  - Has origin **Treasure Hunters** AND Has valid civic: **Letters of Marque**

## Option 7 of 11: They will be found.

Button text key: `pirate.2.g`

### Shows if

The option is only shown if:

- Has Government: Representative Democracy OR Has Government: Communal Parity
- **None of these:**
  - Has origin **Storm Chasers**
  - Has origin **Treasure Hunters** AND Has valid civic: **Letters of Marque**

## Option 8 of 11: They must be brought back into the fold.

Button text key: `pirate.2.h`

### Shows if

The option is only shown if:

- Has Government: Criminal Syndicate OR Has Government: Pirate Haven OR Has Government: Subversive Cult
- **None of these:**
  - Has origin **Storm Chasers**
  - Has origin **Treasure Hunters** AND Has valid civic: **Letters of Marque**

## Option 9 of 11: Damned pirates...

Button text key: `pirate.2.i`

### Shows if

The option is only shown if:

- **None of these:**
  - Has Spiritualist Government: **yes**
  - Has Militarist Government: **yes**
  - Has Government: Bandit Commune
  - Has Materialist Government: **yes**
  - Has Pacifist Government: **yes**
  - Has Government: Despotic Empire
  - Has Government: Feudal Empire
  - Has Government: Constitutional Dictatorship
  - Has Government: Enlightened Monarchy
  - Has Government: Elective Monarchy
  - Has Government: Bandit Kingdom
  - Has Purifier Government: **yes**
  - Has Government: Megacorporation
  - Has Government: Worker Cooperative
  - Has Government: Plutocratic Oligarchy
  - Has Government: Trade League
  - Has Government: Representative Democracy
  - Has Government: Communal Parity
  - Has Government: Criminal Syndicate
  - Has Government: Pirate Haven
  - Has Government: Subversive Cult
  - Has Government: Successor Khanate
  - Has Government: Horde Successor State
  - Has origin **Storm Chasers**
  - Has origin **Treasure Hunters** AND Has valid civic: **Letters of Marque**

### Effects

- Log Error: \[Root.GetGovernmentName\] Is Missing An Option In Pirate.1, Using Fallback Option Instead

## Option 10 of 11: Most unfortunate.

Button text key: `pirate.2.j.storm`

### Shows if

The option is only shown if:

- Has origin **Storm Chasers**

## Option 11 of 11: Scurvy dogs!

Button text key: `pirate.2.k`

### Shows if

The option is only shown if:

- **Hidden Trigger:**
  - Has origin **Treasure Hunters**
- Has valid civic: **Letters of Marque**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggered By (1)

Events that fire this event:

- [Space Pirates](https://www.stnewhorizons.org/ai/events/pirate.5.md) (`pirate.5`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Space Pirates](https://www.stnewhorizons.org/ai/events/pirate.5.md) (`pirate.5`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Space Pirates](https://www.stnewhorizons.org/ai/events/pirate.5.md) (`pirate.5`)
- depth 1: [The Birth of Space Piracy](https://www.stnewhorizons.org/ai/events/pirate.1.md) (`pirate.1`) <- **this event**
- depth 1: [Rogue Units](https://www.stnewhorizons.org/ai/events/pirate.6.md) (`pirate.6`)
- depth 1: [The Birth of Space Piracy](https://www.stnewhorizons.org/ai/events/pirate.7.md) (`pirate.7`)
- depth 1: [Rogue Jem'Hadar](https://www.stnewhorizons.org/ai/events/pirate.8.md) (`pirate.8`)

## Flags set by this event

`birth_of_piracy`, `pirate_encountered`, `pirates_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
