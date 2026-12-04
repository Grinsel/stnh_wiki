# Warp-Capable Species Contact

- **Type:** Event
- **ID:** `STH_warpcapable.5`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.5](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Warp-Capable Species Contact (text key `STH_warpcapable.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description (19 variants)

The event text has 19 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 19

Soraya neryshu \[Root.GetName\]. On behalf of the First Minister of the \[contact_empire.GetName\] we welcome you to this part of the galaxy. May you walk with the prophets.

## Description variant 2 of 19

Greetings from \[contact_empire.GetRulerName\] of the \[contact_empire.GetName\]. We are a long-lived species with very long memories, so these first impressions will last for a long time. Unfortunately...

## Description variant 3 of 19

Greetings from the frozen world of Barzan II, we look forward to further transactions with \[from.GetSpeciesName\].

## Description variant 4 of 19

Welcome to Xahea and greeting from the Xahean Council, we welcome \[from.GetSpeciesName\] to our world. Our instincts tell us this will be a pleasant interaction.

## Description variant 5 of 19

Greetings from \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], spokesperson for the Houses of Betazed, keepers of the Holy Rings of Betazed and the Sacred Chalice of Rixx. We sense you are fellow startravellers, \[Root.GetSpeciesName\]. Welcome.

## Description variant 6 of 19

I am authorized to offer you cordial greetings from the \[contact_empire.GetName\]. We have built a peaceful system of government that operates under the supervision of a council led by \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. May our two nations know nothing but peace.

## Description variant 7 of 19

Greetings \[Root.GetSpeciesName\], we are the \[contact_empire.GetName\]. You will find that we are receptive to further communication and welcome your contact.

## Description variant 8 of 19

Greetings from the \[contact_empire.GetName\]. We are a peaceful nation, justly ruled by our beloved \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. Whatever grievances might arise between our people in the future, we hope they can be settled through dialogue rather than violence.

## Description variant 9 of 19

Well met, friends. We are the \[contact_empire.GetName\], a nation built on the principles of peaceful coexistence and individual freedoms. \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the current head of our government, has expressed a sincere hope for a lasting friendship between our two peoples.

## Description variant 10 of 19

The name of your contact vessel bears a close resemblance to an impolite term in our language, \[Root.GetSpeciesName\]. Nevertheless, we are the \[contact_empire.GetName\], and we are pleased to make your acquaintance.

## Description variant 11 of 19

What do you mean, we all look the same? How rude. We are the \[contact_empire.GetName\], and we are pleased to make your acquaintance. I see by the design of \[Root.GetSpeciesName\] vessels that you aren't as meticulous in your designs as we are.

## Description variant 12 of 19

Greetings from the \[contact_empire.GetName\]. We are happy to make your acquaintance and hope that trade can commence shortly under the Rigellian Trade Commission.

## Description variant 13 of 19

Alien beings, I speak on behalf of \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the undisputed ruler of the \[contact_empire.GetName\]. Respect our borders and keep out of \[contact_empire.GetSpeciesName\] affairs, and perhaps our mighty fleets will refrain from visiting your wretched worlds.

## Description variant 14 of 19

\[Root.GetSpeciesName\]. Come talk \[Root.GetSpeciesName\]. We Nausicaan. You weak.

## Description variant 15 of 19

I bring greetingsss from the Gorn Hegemony, ruled by the undisssputed leader \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. Resspect our bordersss and sstay out of our affairsss, and our mighty fleetsss will refrain from visssiting your worldssssss.

## Description variant 16 of 19

\<BEGIN TRANSLATION\> You are entering Ba'ul territory, we do not desire further contact from you, unless we have a need of you. Leave our domain now. \<END TRANSLATION\>

## Description variant 17 of 19

I speak on behalf of the Terra Prime organisation, and I come with a message for your depraved species. As long as you stay far away from our territory and pursue your nefarious agendas elsewhere, there may yet be peace between our nations.

## Description variant 18 of 19

Ah, yes, the alien-loving profligates from Earth. According to our agreement, the planet \[Mars.GetName\] is off limits to you or your hideous alien associates. If you respect our borders and keep out of our affairs, perhaps we will refrain from using the Verteron Array on your planet.

## Description variant 19 of 19

I bring greetings from \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the undisputed ruler of the \[contact_empire.GetName\]. Respect our borders and keep out of our affairs, and perhaps our mighty fleets will refrain from visiting your worlds.

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Country flag *"warpcapable_age"* is set OR Country type is **Warp Capable**
  - **Not:** Country flag *"warp_capable_dip_freeze"* is set
- **THIS:**
  - Is not an Assimilator

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"warp_cap_contact_empire"*
  - +100 Add Awareness
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Kaminar Kelpien Planet
  - Remember this as target *"kaminar_kelpien_planet"*

## Options (23)

1. What are warp-capable species?
2. The United Federation of Planets would welcome you as a member.
3. The United Federation of Planets would welcome you as a member.
4. Join the Cardassian Union for a stronger future.
5. Join the Cardassian Union for a stronger future.
6. Imagine the profit that could be made if you were to join us in an economic union.
7. Imagine the profit that could be made if you were to join us in an economic union.
8. The Romulan Star Empire can offer you protection and power.
9. The Romulan Star Empire can offer you protection and power.
10. Switch to regular Diplomatic Window for 30 days.
11. Arrange Second Contact.
12. Would you be willing for one of our scientists to visit your planet?
13. Investigate civil war...
14. Investigate mysterious signal from a Kelpien Village.
15. Visit a Bajoran Temple.
16. Can we request shore leave?
17. The Caves of Mak'ala.
18. May we try this famous Ktarian game we have heard so much about?
19. The Barzan Wormhole.
20. Request a sample of purified Dilithium.
21. Answer a distress Call.
22. Reintegration of \[mars.GetName\].
23. Close Session.

## Option 1 of 23: What are warp-capable species?

Button text key: `STH_warpcapable.5.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Warp-capable species have mastered warp travel, but they are not engaging with the galactic landscape due to internal decisions they have made. They are willing to have observation outposts built in their territory and will station a presence there, enabling certain species to interact with them in a unique way. For now, however, they are intent on minding their own borders.

## Option 2 of 23: The United Federation of Planets would welcome you as a member.

Button text key: `STH_warpcapable.5.b`

### Requires

The option can only be picked if:

- **None of the following:**
  - **The source:**
    - Country flag *"terra_prime_mars"* is set

### Shows if

The option is only shown if:

- **The root scope:**
  - Country flag *"united_federation_of_planets"* is set
- **FROM -> The capital planet:**
  - Has Observation Outpost: **no**

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Your Federation sounds an interesting proposal, however this is not something we should rush into. Build an observation tower and we can formally start conversations.

## Option 3 of 23: The United Federation of Planets would welcome you as a member.

Button text key: `STH_warpcapable.5.b`

### Requires

The option can only be picked if:

- **None of the following:**
  - **The source:**
    - Country flag *"terra_prime_mars"* is set
- **None of the following:**
  - **Any Situation:**
    - Is Situation Type: Warp Capable Empire Federation Membership

### Shows if

The option is only shown if:

- **The root scope:**
  - Country flag *"united_federation_of_planets"* is set
- **FROM -> The capital planet:**
  - Has Observation Outpost: **yes**

### Effects

- **FROM:**
  - Trigger event [STH_warpcapable.80](https://www.stnewhorizons.org/ai/events/STH_warpcapable.80.md) after 2 days

### Triggers events

- [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_warpcapable.80.md) (`STH_warpcapable.80`)

## Option 4 of 23: Join the Cardassian Union for a stronger future.

Button text key: `STH_warpcapable.5.c`

### Shows if

The option is only shown if:

- **The root scope:**
  - Country flag *"cardassian_union"* is set
- **FROM -> The capital planet:**
  - Has Observation Outpost: **no**

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Unified strength sounds an interesting proposal, however this is not something we should rush into. Build an observation tower and we can formally start conversations.

## Option 5 of 23: Join the Cardassian Union for a stronger future.

Button text key: `STH_warpcapable.5.c`

### Requires

The option can only be picked if:

- **None of the following:**
  - **Any Situation:**
    - Is Situation Type: Minor Empire Integration

### Shows if

The option is only shown if:

- **The root scope:**
  - Country flag *"cardassian_union"* is set
- **FROM -> The capital planet:**
  - Has Observation Outpost: **yes**

### Effects

- **FROM:**
  - Trigger event [STH_warpcapable.80](https://www.stnewhorizons.org/ai/events/STH_warpcapable.80.md) after 2 days

### Triggers events

- [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_warpcapable.80.md) (`STH_warpcapable.80`)

## Option 6 of 23: Imagine the profit that could be made if you were to join us in an economic union.

Button text key: `STH_warpcapable.5.d`

### Shows if

The option is only shown if:

- **The root scope:**
  - Country flag *"ferengi_alliance"* is set
- **FROM -> The capital planet:**
  - Has Observation Outpost: **no**

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** A healthy economy is a wise idea, however this is not something we should rush into. Build an observation tower and we can formally start conversations.

## Option 7 of 23: Imagine the profit that could be made if you were to join us in an economic union.

Button text key: `STH_warpcapable.5.d`

### Requires

The option can only be picked if:

- **None of the following:**
  - **Any Situation:**
    - Is Situation Type: Minor Empire Integration

### Shows if

The option is only shown if:

- **The root scope:**
  - Country flag *"ferengi_alliance"* is set
- **FROM -> The capital planet:**
  - Has Observation Outpost: **yes**

### Effects

- **FROM:**
  - Trigger event [STH_warpcapable.80](https://www.stnewhorizons.org/ai/events/STH_warpcapable.80.md) after 2 days

### Triggers events

- [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_warpcapable.80.md) (`STH_warpcapable.80`)

## Option 8 of 23: The Romulan Star Empire can offer you protection and power.

Button text key: `STH_warpcapable.5.e`

### Shows if

The option is only shown if:

- **The root scope:**
  - Country flag *"romulan_star_empire"* is set
- **FROM -> The capital planet:**
  - Has Observation Outpost: **no**

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** We welcome this prospect, however this is not something we should rush into. Build an observation tower and we can formally start conversations.

## Option 9 of 23: The Romulan Star Empire can offer you protection and power.

Button text key: `STH_warpcapable.5.e`

### Requires

The option can only be picked if:

- **None of the following:**
  - **Any Situation:**
    - Is Situation Type: Minor Empire Integration

### Shows if

The option is only shown if:

- **The root scope:**
  - Country flag *"romulan_star_empire"* is set
- **FROM -> The capital planet:**
  - Has Observation Outpost: **yes**

### Effects

- **FROM:**
  - Trigger event [STH_warpcapable.80](https://www.stnewhorizons.org/ai/events/STH_warpcapable.80.md) after 2 days

### Triggers events

- [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_warpcapable.80.md) (`STH_warpcapable.80`)

## Option 10 of 23: Switch to regular Diplomatic Window for 30 days.

Button text key: `STH_warpcapable.5.freeze`

### Shows if

The option is only shown if:

- **The source:**
  - **Not:** Country flag *"warp_capable_dip_freeze"* is set

### Effects

- **Response text:** Switching window style to the default diplomatic window next time you speak with this Warp Capable Civ. Effect lasts for 30 days each time selected.
- **FROM:**
  - Set country flag *"warp_capable_dip_freeze"* (29 days)
  - Set Country Type: Static Primitive
  - Trigger event [STH_warpcapable.500](https://www.stnewhorizons.org/ai/events/STH_warpcapable.500.md) after 30 days

### Triggers events

- [`STH_warpcapable.500`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.500.md)

### Flags set

`warp_capable_dip_freeze`

## Option 11 of 23: Arrange Second Contact.

Button text key: `STH_warpcapable.5.f`

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"warpcapable_second_contact"* is set
  - Country flag *"warpcapable_second_contact_delay"* is set
  - **All of:**
    - **The root scope:**
      - Country flag *"united_earth"* is set OR Country flag *"united_federation_of_planets"* is set
    - **The source:**
      - Country flag *"terra_prime_mars"* is set

### Effects

- Set country flag *"warpcapable_second_contact"*
- Set country flag *"warpcapable_second_contact_delay"* (360 days)
- Trigger event [STH_warpcapable.30](https://www.stnewhorizons.org/ai/events/STH_warpcapable.30.md) after 7 days (random delay up to 1 days)
- **The source:**
  - Set country flag *"second_contact_country"* (30 days)

### Triggers events

- [Second Contact Mission](https://www.stnewhorizons.org/ai/events/STH_warpcapable.30.md) (`STH_warpcapable.30`)

### Flags set

`second_contact_country`, `warpcapable_second_contact`, `warpcapable_second_contact_delay`

## Option 12 of 23: Would you be willing for one of our scientists to visit your planet?

Button text key: `STH_warpcapable.5.gen`

### Requires

The option can only be picked if:

- **None of the following:**
  - **The source:**
    - Country flag *"baul_high_council"* is set

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"warpcapable_generic_cooldown"* is set
  - Country flag *"STH_warpcapable_conf_cooldown"* is set

### Effects

- **Response text:** We would love to host one of your scientific teams, they are welcome to spend some time amongst our own scientific and cultural teams. I am sure we have some things we could teach even your great minds.
- Trigger event [STH_warpcapable.21](https://www.stnewhorizons.org/ai/events/STH_warpcapable.21.md) after 4 days (random delay up to 1 days)
- Set country flag *"STH_warpcapable_conf_cooldown"* (30 days)

### Triggers events

- [Knowledge Sharing](https://www.stnewhorizons.org/ai/events/STH_warpcapable.21.md) (`STH_warpcapable.21`)

### Flags set

`STH_warpcapable_conf_cooldown`

## Option 13 of 23: Investigate civil war...

Button text key: `STH_warpcapable.5.baul1`

### Requires

The option can only be picked if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Kaminar Civil War Ongoing
- **Not:** Country flag *"STH_warpcapable.5.baul1_start"* is set

### Shows if

The option is only shown if:

- **The source:**
  - Country flag *"baul_high_council"* is set

### Effects

- **Response text:** It appears there are two sentient species on the planet both looking for control of Kaminar. The Technologically advanced Ba'ul and the docile Kelpiens.
- Trigger event [STH_kelpien_flavour.2](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.2.md) after 5 days
- Set country flag *"STH_warpcapable.5.baul1_start"*

### Triggers events

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.2.md) (`STH_kelpien_flavour.2`)

### Flags set

`STH_warpcapable.5.baul1_start`

## Option 14 of 23: Investigate mysterious signal from a Kelpien Village.

Button text key: `STH_warpcapable.5.baul2`

### Requires

The option can only be picked if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Kaminar Civil War Ongoing
- **Not:** Country flag *"kelpian_civil_war_option"* is set

### Shows if

The option is only shown if:

- **The source:**
  - Country flag *"baul_high_council"* is set

### Effects

- **Response text:** The Kelpiens live a simple life, but there appears to be a strange signal that could only be produced by advanced technology coming from the planets surface.
- **Enable special project:**
  - Name: Investigate signal from Kaminar
  - Location: Event Target:Kaminar Kelpien Planet
- Set country flag *"kelpian_civil_war_option"*

### Flags set

`kelpian_civil_war_option`

## Option 15 of 23: Visit a Bajoran Temple.

Button text key: `STH_warpcapable.5.baj`

### Requires

The option can only be picked if:

- **Not:** Country flag *"warpcapable_bajoran_start"* is set

### Shows if

The option is only shown if:

- **The source:**
  - Country flag *"bajoran_republic"* is set

### Effects

- **Response text:** The prophets guide us along our path, and we believe all beings contain the spiritual pagh. We welcome you to visit one of our temples and experience the wisdom of the Prophets.
- Trigger event [STH_warpcapable.10](https://www.stnewhorizons.org/ai/events/STH_warpcapable.10.md) after 5 days

### Triggers events

- [Bajoran Temple Visit](https://www.stnewhorizons.org/ai/events/STH_warpcapable.10.md) (`STH_warpcapable.10`)

## Option 16 of 23: Can we request shore leave?

Button text key: `STH_warpcapable.5.risa`

### Requires

The option can only be picked if:

- **Not:** Country flag *"warpcapable_risa_cooldown"* is set

### Shows if

The option is only shown if:

- **The source:**
  - Country flag *"risian_hedony"* is set

### Effects

- **Response text:** Our golden beaches, tropical climates and our hospitality industry can not wait to welcome you to Risa.
- Trigger event [STH_warpcapable.25](https://www.stnewhorizons.org/ai/events/STH_warpcapable.25.md) after 5 days

### Triggers events

- [Risan Shore Leave](https://www.stnewhorizons.org/ai/events/STH_warpcapable.25.md) (`STH_warpcapable.25`)

## Option 17 of 23: The Caves of Mak'ala.

Button text key: `STH_warpcapable.5.trill`

### Requires

The option can only be picked if:

- **Not:** Country flag *"warpcapable_trill_start"* is set

### Shows if

The option is only shown if:

- **The source:**
  - Country flag *"trill_republic"* is set

### Effects

- **Response text:** A visit to the Trill symbionts at the Caves of Mak'ala, a series of interconnecting underground caves on Trill is considered a great honour.
- Trigger event [STH_warpcapable.17](https://www.stnewhorizons.org/ai/events/STH_warpcapable.17.md) after 5 days (random delay up to 3 days)

### Triggers events

- [The Caves of Mak'ala](https://www.stnewhorizons.org/ai/events/STH_warpcapable.17.md) (`STH_warpcapable.17`)

## Option 18 of 23: May we try this famous Ktarian game we have heard so much about?

Button text key: `STH_warpcapable.5.kta`

### Requires

The option can only be picked if:

- **Not:** Country flag *"warpcapable_ktarian_start"* is set

### Shows if

The option is only shown if:

- **The source:**
  - Country flag *"ktarian_coalition"* is set

### Effects

- **Response text:** Be our guests, but be careful it can be addictive!
- Trigger event [STH_warpcapable.12](https://www.stnewhorizons.org/ai/events/STH_warpcapable.12.md) after 2 days (random delay up to 1 days)

### Triggers events

- [A mysterious game](https://www.stnewhorizons.org/ai/events/STH_warpcapable.12.md) (`STH_warpcapable.12`)

## Option 19 of 23: The Barzan Wormhole.

Button text key: `STH_warpcapable.5.barz`

### Requires

The option can only be picked if:

- **Not:** Country flag *"barzan_wormhole_bid_yes"* is set

### Shows if

The option is only shown if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 150
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 40
- **The source:**
  - Country flag *"barzan_planetary_republic"* is set
- **Any System:**
  - Star flag *"barzan"* is set
  - Is owned by The root scope -> The owner

### Effects

- **Response text:** The Barzan Wormhole is a spectacular sight, we have little interest in travel, but plenty of interest in Latinum. Will you consider joining the auction?
- Trigger event [STH_warpcapable.50](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) after 2 days (random delay up to 1 days)

### Triggers events

- [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`)

## Option 20 of 23: Request a sample of purified Dilithium.

Button text key: `STH_warpcapable.5.xah`

### Requires

The option can only be picked if:

- **Not:** Country flag *"warpcapable_xahea_start"* is set

### Shows if

The option is only shown if:

- **The source:**
  - Country flag *"xahean_council"* is set

### Effects

- **Response text:** Xahea processes some of the most pure natural Dilithium in the Beta Quadrant, we would be willing to provide you a sample as an offer of goodwill.
- Trigger event [STH_warpcapable.20](https://www.stnewhorizons.org/ai/events/STH_warpcapable.20.md) after 3 days (random delay up to 1 days)

### Triggers events

- [Natural Dilithium](https://www.stnewhorizons.org/ai/events/STH_warpcapable.20.md) (`STH_warpcapable.20`)

## Option 21 of 23: Answer a distress Call.

Button text key: `STH_warpcapable.5.orn`

### Requires

The option can only be picked if:

- **Not:** Country flag *"warpcapable_ornaran_start"* is set

### Shows if

The option is only shown if:

- **The source:**
  - Country flag *"ornaran_society"* is set

### Effects

- **Response text:** STH Warpcapable.5.Orn.Response
- Trigger event [STH_warpcapable.62](https://www.stnewhorizons.org/ai/events/STH_warpcapable.62.md) after 3 days (random delay up to 1 days)

### Triggers events

- [Symbiosis](https://www.stnewhorizons.org/ai/events/STH_warpcapable.62.md) (`STH_warpcapable.62`)

## Option 22 of 23: Reintegration of \[mars.GetName\].

Button text key: `STH_warpcapable.5.mars`

### Shows if

The option is only shown if:

- **The root scope:**
  - Country flag *"united_earth"* is set OR Country flag *"united_federation_of_planets"* is set
- **The source:**
  - Country flag *"terra_prime_mars"* is set

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** This is not something we would rush into. Build an observation tower and we can formally start conversations.

## Option 23 of 23: Close Session.

Button text key: `STH_warpcapable.5.z`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_custom_diplomacy`

## Triggers (12)

Events this event fires:

- [The Sound of Thunder](https://www.stnewhorizons.org/ai/events/STH_kelpien_flavour.2.md) (`STH_kelpien_flavour.2`) - from option 13
- [Bajoran Temple Visit](https://www.stnewhorizons.org/ai/events/STH_warpcapable.10.md) (`STH_warpcapable.10`) - from option 15
- [A mysterious game](https://www.stnewhorizons.org/ai/events/STH_warpcapable.12.md) (`STH_warpcapable.12`) - from option 18
- [The Caves of Mak'ala](https://www.stnewhorizons.org/ai/events/STH_warpcapable.17.md) (`STH_warpcapable.17`) - from option 17
- [Natural Dilithium](https://www.stnewhorizons.org/ai/events/STH_warpcapable.20.md) (`STH_warpcapable.20`) - from option 20
- [Knowledge Sharing](https://www.stnewhorizons.org/ai/events/STH_warpcapable.21.md) (`STH_warpcapable.21`) - from option 12
- [Risan Shore Leave](https://www.stnewhorizons.org/ai/events/STH_warpcapable.25.md) (`STH_warpcapable.25`) - from option 16
- [Second Contact Mission](https://www.stnewhorizons.org/ai/events/STH_warpcapable.30.md) (`STH_warpcapable.30`) - from option 11
- [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`) - from option 19
- [Symbiosis](https://www.stnewhorizons.org/ai/events/STH_warpcapable.62.md) (`STH_warpcapable.62`) - from option 21
- [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_warpcapable.80.md) (`STH_warpcapable.80`) - from option 3, option 5, option 7, option 9
- [`STH_warpcapable.500`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.500.md) - from option 10

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)
- depth 11: [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`)
- depth 12: [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`) <- **this event**

## Flags set by this event

`kelpian_civil_war_option`, `second_contact_country`, `STH_warpcapable.5.baul1_start`, `STH_warpcapable_conf_cooldown`, `warp_capable_dip_freeze`, `warpcapable_second_contact`, `warpcapable_second_contact_delay`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
