# Auctioning A Relic

- **Type:** Event
- **ID:** `STH_relic_hunters.600`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.600](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.600)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Auctioning A Relic (text key `STH_relic_hunters.600.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_smugglers_in_bar` ([image](https://www.stnewhorizons.org/pictures/smugglers_in_bar.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We are known as skilled and reliable brokers, so hosting our our own auction is no issue. Which Relic shall we auction?

**Condition** (this text is used if):

- **Not:** Target "STH relic hunters broker country" exists

## Description variant 2 of 2

We have contracted a skilled and reliable broker, the \[STH_relic_hunters_broker_country.GetName\], to host the auction. They are only charging a modest commission fee. Which Relic shall we auction?

**Condition** (this text is used if):

- Target "STH relic hunters broker country" exists

## Options (27)

1. colAndor Scrolls - Min Bid:
2. Orb Of Contemplations - Min Bid:
3. Orb Of Memory - Min Bid:
4. Orb Of Peace - Min Bid:
5. Orb Of Prophecy - Min Bid:
6. Orb Of Souls - Min Bid:
7. Orb Of Time - Min Bid:
8. Orb Of Unity - Min Bid:
9. Orb Of Wisdom - Min Bid:
10. Sacred Chalice of Rixx - Min Bid:
11. Never Ending Sacrifice - Min Bid:
12. Enigma Tales - Min Bid:
13. Meditations On A Crimson Shadow - Min Bid:
14. Rules of Acquisition - Min Bid:
15. Sword of Kahless - Min Bid:
16. Hand of Kull - Min Bid:
17. G'boj Torch - Min Bid:
18. Sabak's Armour - Min Bid:
19. Order of Basai - Min Bid:
20. Order of Bat'leth - Min Bid:
21. Yan-Isleth - Min Bid:
22. Kir'Shara - Min Bid:
23. Stone of Gol - Min Bid:
24. Phoenix - Min Bid:
25. Sword of Terra - Min Bid:
26. Zefram's Shotgun - Min Bid:
27. Perhaps another time.

## Option 1 of 27: colAndor Scrolls - Min Bid:

Button text key: `STH_relic_hunters.600.r_colAndor_scrolls`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: colAndor Scrolls

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 1
  - Trigger event [STH_relic_hunters.601](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.601.md) after 7 days

### Triggers events

- [`STH_relic_hunters.601`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.601.md)

## Option 2 of 27: Orb Of Contemplations - Min Bid:

Button text key: `STH_relic_hunters.600.r_orb_of_contemplation`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Orb of Contemplation

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 2
  - Trigger event [STH_relic_hunters.603](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.603.md) after 7 days

### Triggers events

- [`STH_relic_hunters.603`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.603.md)

## Option 3 of 27: Orb Of Memory - Min Bid:

Button text key: `STH_relic_hunters.600.r_orb_of_memory`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Orb of Memory

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 3
  - Trigger event [STH_relic_hunters.605](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.605.md) after 7 days

### Triggers events

- [`STH_relic_hunters.605`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.605.md)

## Option 4 of 27: Orb Of Peace - Min Bid:

Button text key: `STH_relic_hunters.600.r_orb_of_peace`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Orb of Peace

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 4
  - Trigger event [STH_relic_hunters.607](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.607.md) after 7 days

### Triggers events

- [`STH_relic_hunters.607`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.607.md)

## Option 5 of 27: Orb Of Prophecy - Min Bid:

Button text key: `STH_relic_hunters.600.r_orb_of_prophecy`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Orb of Prophecy

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 5
  - Trigger event [STH_relic_hunters.609](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.609.md) after 7 days

### Triggers events

- [`STH_relic_hunters.609`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.609.md)

## Option 6 of 27: Orb Of Souls - Min Bid:

Button text key: `STH_relic_hunters.600.r_orb_of_souls`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Orb of Souls

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 6
  - Trigger event [STH_relic_hunters.611](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.611.md) after 7 days

### Triggers events

- [`STH_relic_hunters.611`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.611.md)

## Option 7 of 27: Orb Of Time - Min Bid:

Button text key: `STH_relic_hunters.600.r_orb_of_time`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Orb of Time

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 7
  - Trigger event [STH_relic_hunters.613](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.613.md) after 7 days

### Triggers events

- [`STH_relic_hunters.613`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.613.md)

## Option 8 of 27: Orb Of Unity - Min Bid:

Button text key: `STH_relic_hunters.600.r_orb_of_unity`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Orb of Unity

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 8
  - Trigger event [STH_relic_hunters.615](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.615.md) after 7 days

### Triggers events

- [`STH_relic_hunters.615`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.615.md)

## Option 9 of 27: Orb Of Wisdom - Min Bid:

Button text key: `STH_relic_hunters.600.r_orb_of_wisdom`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Orb of Wisdom

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 9
  - Trigger event [STH_relic_hunters.617](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.617.md) after 7 days

### Triggers events

- [`STH_relic_hunters.617`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.617.md)

## Option 10 of 27: Sacred Chalice of Rixx - Min Bid:

Button text key: `STH_relic_hunters.600.r_sacred_chalice_of_rixx`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Sacred Chalice of Rixx

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 10
  - Trigger event [STH_relic_hunters.619](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.619.md) after 7 days

### Triggers events

- [`STH_relic_hunters.619`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.619.md)

## Option 11 of 27: Never Ending Sacrifice - Min Bid:

Button text key: `STH_relic_hunters.600.r_never_ending_sacrifice`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: The Never Ending Sacrifice

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 11
  - Trigger event [STH_relic_hunters.621](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.621.md) after 7 days

### Triggers events

- [`STH_relic_hunters.621`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.621.md)

## Option 12 of 27: Enigma Tales - Min Bid:

Button text key: `STH_relic_hunters.600.r_enigma_tales`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Enigma Tales

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 12
  - Trigger event [STH_relic_hunters.623](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.623.md) after 7 days

### Triggers events

- [`STH_relic_hunters.623`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.623.md)

## Option 13 of 27: Meditations On A Crimson Shadow - Min Bid:

Button text key: `STH_relic_hunters.600.r_meditations_on_a_crimson_shadow`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Meditations on a Crimson Shadow

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 13
  - Trigger event [STH_relic_hunters.625](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.625.md) after 7 days

### Triggers events

- [`STH_relic_hunters.625`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.625.md)

## Option 14 of 27: Rules of Acquisition - Min Bid:

Button text key: `STH_relic_hunters.600.r_rules_of_acquisition`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Rules of Acquisition

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 14
  - Trigger event [STH_relic_hunters.627](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.627.md) after 7 days

### Triggers events

- [`STH_relic_hunters.627`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.627.md)

## Option 15 of 27: Sword of Kahless - Min Bid:

Button text key: `STH_relic_hunters.600.r_sword_of_kahless`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Sword of Kahless

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 15
  - Trigger event [STH_relic_hunters.629](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.629.md) after 7 days

### Triggers events

- [`STH_relic_hunters.629`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.629.md)

## Option 16 of 27: Hand of Kull - Min Bid:

Button text key: `STH_relic_hunters.600.r_hand_of_kull`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Hand of Kull

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 16
  - Trigger event [STH_relic_hunters.631](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.631.md) after 7 days

### Triggers events

- [`STH_relic_hunters.631`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.631.md)

## Option 17 of 27: G'boj Torch - Min Bid:

Button text key: `STH_relic_hunters.600.r_gboj_torch`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Torch of G'boj

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 17
  - Trigger event [STH_relic_hunters.633](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.633.md) after 7 days

### Triggers events

- [`STH_relic_hunters.633`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.633.md)

## Option 18 of 27: Sabak's Armour - Min Bid:

Button text key: `STH_relic_hunters.600.r_sabaks_armour`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Sabak's Armour

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 18
  - Trigger event [STH_relic_hunters.635](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.635.md) after 7 days

### Triggers events

- [`STH_relic_hunters.635`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.635.md)

## Option 19 of 27: Order of Basai - Min Bid:

Button text key: `STH_relic_hunters.600.r_order_of_basai`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Order of the Basai

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 19
  - Trigger event [STH_relic_hunters.637](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.637.md) after 7 days

### Triggers events

- [`STH_relic_hunters.637`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.637.md)

## Option 20 of 27: Order of Bat'leth - Min Bid:

Button text key: `STH_relic_hunters.600.r_order_of_batleth`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Order of the Bat'leth

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 20
  - Trigger event [STH_relic_hunters.639](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.639.md) after 7 days

### Triggers events

- [`STH_relic_hunters.639`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.639.md)

## Option 21 of 27: Yan-Isleth - Min Bid:

Button text key: `STH_relic_hunters.600.r_yan_isleth`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Yan-Isleth

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 21
  - Trigger event [STH_relic_hunters.641](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.641.md) after 7 days

### Triggers events

- [`STH_relic_hunters.641`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.641.md)

## Option 22 of 27: Kir'Shara - Min Bid:

Button text key: `STH_relic_hunters.600.r_kir_shara`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Kir'Shara

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 22
  - Trigger event [STH_relic_hunters.643](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.643.md) after 7 days

### Triggers events

- [`STH_relic_hunters.643`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.643.md)

## Option 23 of 27: Stone of Gol - Min Bid:

Button text key: `STH_relic_hunters.600.r_stone_of_gol`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Stone of Gol

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 23
  - Trigger event [STH_relic_hunters.645](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.645.md) after 7 days

### Triggers events

- [`STH_relic_hunters.645`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.645.md)

## Option 24 of 27: Phoenix - Min Bid:

Button text key: `STH_relic_hunters.600.r_first_contact_memento`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: A memento from humanity's First Contact

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 24
  - Trigger event [STH_relic_hunters.647](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.647.md) after 7 days

### Triggers events

- [`STH_relic_hunters.647`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.647.md)

## Option 25 of 27: Sword of Terra - Min Bid:

Button text key: `STH_relic_hunters.600.r_terran_sword`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Terran Sword of State

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 25
  - Trigger event [STH_relic_hunters.649](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.649.md) after 7 days

### Triggers events

- [`STH_relic_hunters.649`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.649.md)

## Option 26 of 27: Zefram's Shotgun - Min Bid:

Button text key: `STH_relic_hunters.600.r_zefram_shotgun`

**Tooltip:** *We will hear the outcome of the auction soon.* (key `artifact_relic_hunters_sell_relic_black_market_auction_in_progress`)

### Shows if

The option is only shown if:

- Has Relic: Zefram Cochrane's Shotgun

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_auction_relic_id"* = 26
  - Trigger event [STH_relic_hunters.651](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.651.md) after 7 days

### Triggers events

- [`STH_relic_hunters.651`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.651.md)

## Option 27 of 27: Perhaps another time.

Button text key: `STH_relic_hunters.600.nope`

### Effects

- **If the following is true:**
  - **Not:** Target "STH relic hunters broker country" exists
- **Then do:**
  - Gain Latinum +5
- **Otherwise:**
  - *No Refunds!*

## Triggers (26)

Events this event fires:

- [`STH_relic_hunters.601`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.601.md) - from option 1
- [`STH_relic_hunters.603`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.603.md) - from option 2
- [`STH_relic_hunters.605`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.605.md) - from option 3
- [`STH_relic_hunters.607`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.607.md) - from option 4
- [`STH_relic_hunters.609`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.609.md) - from option 5
- [`STH_relic_hunters.611`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.611.md) - from option 6
- [`STH_relic_hunters.613`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.613.md) - from option 7
- [`STH_relic_hunters.615`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.615.md) - from option 8
- [`STH_relic_hunters.617`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.617.md) - from option 9
- [`STH_relic_hunters.619`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.619.md) - from option 10
- [`STH_relic_hunters.621`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.621.md) - from option 11
- [`STH_relic_hunters.623`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.623.md) - from option 12
- [`STH_relic_hunters.625`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.625.md) - from option 13
- [`STH_relic_hunters.627`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.627.md) - from option 14
- [`STH_relic_hunters.629`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.629.md) - from option 15
- [`STH_relic_hunters.631`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.631.md) - from option 16
- [`STH_relic_hunters.633`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.633.md) - from option 17
- [`STH_relic_hunters.635`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.635.md) - from option 18
- [`STH_relic_hunters.637`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.637.md) - from option 19
- [`STH_relic_hunters.639`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.639.md) - from option 20
- [`STH_relic_hunters.641`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.641.md) - from option 21
- [`STH_relic_hunters.643`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.643.md) - from option 22
- [`STH_relic_hunters.645`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.645.md) - from option 23
- [`STH_relic_hunters.647`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.647.md) - from option 24
- [`STH_relic_hunters.649`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.649.md) - from option 25
- [`STH_relic_hunters.651`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.651.md) - from option 26

## Event Chain

Part of a chain of 54 events linked by triggering. Chain start: [Auctioning A Relic](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.600.md) (`STH_relic_hunters.600`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Auctioning A Relic](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.600.md) (`STH_relic_hunters.600`) <- **this event**
- depth 1: [`STH_relic_hunters.601`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.601.md)
- depth 1: [`STH_relic_hunters.603`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.603.md)
- depth 1: [`STH_relic_hunters.605`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.605.md)
- depth 1: [`STH_relic_hunters.607`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.607.md)
- depth 1: [`STH_relic_hunters.609`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.609.md)
- depth 1: [`STH_relic_hunters.611`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.611.md)
- depth 1: [`STH_relic_hunters.613`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.613.md)
- depth 1: [`STH_relic_hunters.615`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.615.md)
- depth 1: [`STH_relic_hunters.617`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.617.md)
- depth 1: [`STH_relic_hunters.619`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.619.md)
- depth 1: [`STH_relic_hunters.621`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.621.md)
- depth 1: [`STH_relic_hunters.623`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.623.md)
- depth 1: [`STH_relic_hunters.625`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.625.md)
- depth 1: [`STH_relic_hunters.627`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.627.md)
- depth 1: [`STH_relic_hunters.629`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.629.md)
- depth 1: [`STH_relic_hunters.631`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.631.md)
- depth 1: [`STH_relic_hunters.633`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.633.md)
- depth 1: [`STH_relic_hunters.635`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.635.md)
- depth 1: [`STH_relic_hunters.637`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.637.md)
- depth 1: [`STH_relic_hunters.639`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.639.md)
- depth 1: [`STH_relic_hunters.641`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.641.md)
- depth 1: [`STH_relic_hunters.643`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.643.md)
- depth 1: [`STH_relic_hunters.645`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.645.md)
- depth 1: [`STH_relic_hunters.647`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.647.md)
- depth 1: [`STH_relic_hunters.649`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.649.md)
- depth 1: [`STH_relic_hunters.651`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.651.md)
- depth 2: [Auction Failed!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.6000.md) (`STH_relic_hunters.6000`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.602.md) (`STH_relic_hunters.602`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.604.md) (`STH_relic_hunters.604`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.606.md) (`STH_relic_hunters.606`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.608.md) (`STH_relic_hunters.608`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.610.md) (`STH_relic_hunters.610`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.612.md) (`STH_relic_hunters.612`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.614.md) (`STH_relic_hunters.614`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.616.md) (`STH_relic_hunters.616`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.618.md) (`STH_relic_hunters.618`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.620.md) (`STH_relic_hunters.620`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.622.md) (`STH_relic_hunters.622`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.624.md) (`STH_relic_hunters.624`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.626.md) (`STH_relic_hunters.626`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.628.md) (`STH_relic_hunters.628`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.630.md) (`STH_relic_hunters.630`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.632.md) (`STH_relic_hunters.632`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.634.md) (`STH_relic_hunters.634`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.636.md) (`STH_relic_hunters.636`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.638.md) (`STH_relic_hunters.638`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.640.md) (`STH_relic_hunters.640`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.642.md) (`STH_relic_hunters.642`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.644.md) (`STH_relic_hunters.644`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.646.md) (`STH_relic_hunters.646`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.648.md) (`STH_relic_hunters.648`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.650.md) (`STH_relic_hunters.650`)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.652.md) (`STH_relic_hunters.652`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
