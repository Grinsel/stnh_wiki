# First Contact

- **Type:** Event
- **ID:** `action.100`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.100](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.100)

This entry is split into 2 parts. Parts: [1](https://www.stnewhorizons.org/ai/events/action.100.md) | [2](https://www.stnewhorizons.org/ai/events/action.100.part-2.md)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** First Contact (text key `action.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `on_action_events.txt`

## Description (113 variants)

The event text has 113 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 113

I bring greetings from \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the undisputed ruler of the \[contact_empire.GetName\]. Respect our borders and keep out of our affairs, and perhaps our mighty fleets will refrain from visiting your worlds.

**Condition** (this text is used if):

- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Star Empire OR Has Government: Military Dictatorship OR Has Government: Martial Empire OR Has Government: Martial Dictatorship

## Description variant 2 of 113

Well met. I represent the \[contact_empire.GetName\], led by the illustrious \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. We rule our region of space under a divine mandate, and so long as you do not interfere in our spiritual affairs, our relations may remain cordial.

**Condition** (this text is used if):

- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of the following:**
    - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Theocratic Monarchy OR Has Government: Theocratic Dictatorship OR Has Government: Divine Empire

## Description variant 3 of 113

We are the \[contact_empire.GetName\], minions of the wise \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. Our aim is to improve ourselves through the use of technology, and whether you agree with these goals or not, we trust you will remain amicable neighbors.

**Condition** (this text is used if):

- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of the following:**
    - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Despotic Hegemony OR Has Government: Totalitarian Regime OR Has Government: Illuminated Autocracy OR Has Government: Technocratic Dictatorship

## Description variant 4 of 113

Greetings from the \[contact_empire.GetName\]. We are a peaceful nation, justly ruled by our beloved \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. Whatever grievances might arise between our people in the future, we hope they can be settled through dialogue rather than violence.

**Condition** (this text is used if):

- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of the following:**
    - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Irenic Monarchy OR Has Government: Irenic Dictatorship OR Has Government: Celestial Empire

## Description variant 5 of 113

I speak on behalf of the \[contact_empire.GetName\], and I have been authorized to bring you greetings. As long as you stay out of our internal affairs and treat our great leader \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] with reverence, I see no reason for our diplomatic relations to sour.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Despotic Empire OR Has Government: Feudal Empire OR Has Government: Constitutional Dictatorship OR Has Government: Enlightened Monarchy OR Has Government: Elective Monarchy

## Description variant 6 of 113

\[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] sends regards from the ruling council of the \[contact_empire.GetName\]. We hope for a productive relationship with your people, but be warned that our military will respond to any transgressions near our space with maximum force.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Military Junta OR Has Government: War Council OR Has Government: Citizen Stratocracy

## Description variant 7 of 113

\[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the rest of the religious council bids you greetings. We provide spiritual guidance to the \[contact_empire.GetName\] and our stated goal is to lead this great nation on a path to salvation. Do not cross this path and we may live in friendship.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Theocratic Oligarchy OR Has Government: Holy Tribunal

## Description variant 8 of 113

Greetings. I have been chosen by \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] to represent the \[contact_empire.GetName\] in all diplomatic dealings with your people. We strive to unlock the full potential of technology, and you would do well not to interfere with our pursuit of knowledge.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Executive Committee OR Has Government: Science Directorate

## Description variant 9 of 113

I am authorized to offer you cordial greetings from the \[contact_empire.GetName\]. We have built a peaceful system of government that operates under the supervision of a council led by \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. May our two nations know nothing but peace.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
    - Target "ratling country" exists AND Is the same as Target "ratling country"
  - Has Government: Irenic Bureaucracy

## Description variant 10 of 113

Greetings. I speak for \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the wealthy elite of the \[contact_empire.GetName\]. We are always looking for new trading partners, and hopefully we can come to some sort of accommodation that will benefit the commerce of both our nations.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Megacorporation OR Has Government: Plutocratic Oligarchy

## Description variant 11 of 113

I represent the \[contact_empire.GetName\]. Our elected leader \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] hopes for peaceful relations with your people, but know that we are more than capable of defending our way of life.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Military Commissariat OR Has Government: Assembly of Clans OR Has Government: Citizen Republic

## Description variant 12 of 113

I bring greetings from \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the elected leader of the \[contact_empire.GetName\]. We believe in the right of all sapient beings to fulfill their individual spiritual needs, and we hope you share in this sentiment.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of the following:**
    - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Theocratic Republic

## Description variant 13 of 113

Greetings from the \[contact_empire.GetName\]. \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] is our elected representative, but in truth all citizens have a voice in our government. We strive to better ourselves through technology, a desire we hope you will respect.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Direct Democracy OR Has Government: Rational Consensus

## Description variant 14 of 113

Well met, friends. We are the \[contact_empire.GetName\], a nation built on the principles of peaceful coexistence and individual freedoms. \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the current head of our government, has expressed a sincere hope for a lasting friendship between our two peoples.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of the following:**
    - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Moral Democracy

## Description variant 15 of 113

Greetings from the \[contact_empire.GetName\]. We are a democratic nation committed to upholding the individual freedoms of our citizens. Our elected leader, \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], hopes for a long and productive relationship with your people.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Representative Democracy

## Description variant 16 of 113

Alien beings, I speak on behalf of \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the undisputed ruler of the \[contact_empire.GetName\]. Respect our borders and keep out of \[contact_empire.GetSpeciesName\] affairs, and perhaps our mighty fleets will refrain from visiting your wretched worlds.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Star Empire OR Has Government: Military Dictatorship OR Has Government: Martial Empire OR Has Government: Martial Dictatorship
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**

## Description variant 17 of 113

Heed this message, aliens. I represent the \[contact_empire.GetName\], led by the illustrious \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. We rule our region of space under a divine mandate, and so long as you do not mock our faith in what passes for your culture, there may be peace between us.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Theocratic Monarchy OR Has Government: Theocratic Dictatorship OR Has Government: Divine Empire
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 18 of 113

We are the \[contact_empire.GetName\], minions of the wise \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. Our aim is to improve ourselves through the use of technology. Whether you agree with these goals or not, do not think to challenge us, alien.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Despotic Hegemony OR Has Government: Totalitarian Regime OR Has Government: Illuminated Autocracy OR Has Government: Technocratic Dictatorship
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**

## Description variant 19 of 113

We are the \[contact_empire.GetName\], a peaceful nation ruled justly by our beloved \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. I do not know what barbarity your bizarre species is capable of, but we hope future grievances can be settled through dialogue rather than violence.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Irenic Monarchy OR Has Government: Irenic Dictatorship OR Has Government: Celestial Empire
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 20 of 113

I speak on behalf of the \[contact_empire.GetName\], and I come with a message for your depraved species. As long as you stay out of our internal affairs and treat our great leader \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] with reverence, there may yet be peace between our nations.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Despotic Empire OR Has Government: Feudal Empire OR Has Government: Constitutional Dictatorship OR Has Government: Enlightened Monarchy OR Has Government: Elective Monarchy
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 21 of 113

\[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the ruling council of the \[contact_empire.GetName\] have instructed me to bring you this warning. Keep your ridiculous looking alien ships well away from our space, and know that our military will respond to any transgressions with maximum force.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Military Junta OR Has Government: War Council OR Has Government: Citizen Stratocracy
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 22 of 113

\[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the rest of the religious council demands your attention, heathen creatures. We provide spiritual guidance to the \[contact_empire.GetName\] and our intention is to lead this great nation on a path to salvation. Do not defile this path with your presence, alien.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Theocratic Oligarchy OR Has Government: Holy Tribunal
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 23 of 113

Attention, alien creatures. Unfortunately, I was chosen by \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] to represent the \[contact_empire.GetName\] in all diplomatic dealings with your primitive civilization. We intend to unlock technologies you cannot comprehend - do not interfere.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Executive Committee OR Has Government: Science Directorate
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 24 of 113

After much deliberation, I have been authorized to speak with you on behalf of the \[contact_empire.GetName\]. We have built a peaceful system of government that operates under the supervision of a council led by \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. Your alien influence is not welcome here, and we would prefer if you kept your distance.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Irenic Bureaucracy
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 25 of 113

I speak for \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the wealthy elite of the \[contact_empire.GetName\]. Your alien ways are objectionable to us, but perhaps we can still engage in limited trade - assuming your inferior civilization produces anything of value.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Megacorporation OR Has Government: Plutocratic Oligarchy
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 26 of 113

I represent the \[contact_empire.GetName\]. Our elected leader \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] would have you know that we are more than capable of defending our way of life. Do not interfere in our affairs, aliens.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Military Commissariat OR Has Government: Assembly of Clans OR Has Government: Citizen Republic
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 27 of 113

I come with a message from \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the elected leader of the \[contact_empire.GetName\]. We believe in the right of all sapient beings to fulfill their individual spiritual needs, and will brook no alien interference in this matter.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Theocratic Republic
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 28 of 113

You are speaking to the \[contact_empire.GetName\]. \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] is our elected representative, but in truth all citizens have a voice in our government. We strive to better ourselves through technology, a desire we do not expect primitive aliens such as yourselves to understand.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Direct Democracy OR Has Government: Rational Consensus
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 29 of 113

We are the \[contact_empire.GetName\], a nation built on the principles of peaceful isolation and individual freedoms. \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the current head of our government, requests that you leave us be and pursue your nefarious alien agendas far away from our territory.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Moral Democracy
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 30 of 113

I speak on behalf of the \[contact_empire.GetName\]. We are a democratic nation committed to upholding the individual freedoms of our citizens in a galaxy full of alien horrors. Our elected leader, \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], warns you not to interact with our citizens or approach our space.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Representative Democracy
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 31 of 113

I bring greetings from \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the undisputed ruler of the \[contact_empire.GetName\]. Given your fascinating form, which martial techniques do your warriors employ? We wish to learn more about your species.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Star Empire OR Has Government: Military Dictatorship OR Has Government: Martial Empire OR Has Government: Martial Dictatorship
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 32 of 113

Well met, alien. I represent the \[contact_empire.GetName\], led by the illustrious \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. We rule our region of space under a divine mandate, and so long as you do not interfere in our spiritual affairs, we look forward to learning more about your culture.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Theocratic Monarchy OR Has Government: Theocratic Dictatorship OR Has Government: Divine Empire OR Has Government: Sacrificial Megachurch OR Has Government: Mortal Empire
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 33 of 113

We are the \[contact_empire.GetName\], minions of the wise \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. Our aim is to build an efficient society through the use of technology, and we are always keen to study new alien civilizations to see what can be learned from them.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Despotic Hegemony OR Has Government: Totalitarian Regime OR Has Government: Illuminated Autocracy OR Has Government: Technocratic Dictatorship
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 34 of 113

Fair aliens, I bring greetings from the \[contact_empire.GetName\]. We are a peaceful nation, justly ruled by our beloved \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. We hope today will mark the beginning of an era of friendship between ourselves and your fascinating species.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Irenic Monarchy OR Has Government: Irenic Dictatorship OR Has Government: Celestial Empire
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 35 of 113

I speak on behalf of the \[contact_empire.GetName\], and I bring you greetings. Our great leader \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] is very pleased to have made contact with your unique species, and we look forward to an exchange of culture and ideas.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Despotic Empire OR Has Government: Feudal Empire OR Has Government: Constitutional Dictatorship OR Has Government: Enlightened Monarchy OR Has Government: Elective Monarchy
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 36 of 113

\[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] sends regards from the ruling council of the \[contact_empire.GetName\]. We hope for a productive relationship with your impressive nation, and our military has been instructed to treat all members of your species with respect.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Military Junta OR Has Government: War Council OR Has Government: Citizen Stratocracy
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 37 of 113

\[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the rest of the religious council bids you greetings. We provide spiritual guidance to the \[contact_empire.GetName\] and our stated goal is to lead this great nation on a path to salvation. We would be honored if your great species joins us on this journey.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Theocratic Oligarchy OR Has Government: Holy Tribunal
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 38 of 113

Greetings. I am honored to have been chosen by \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] to represent the \[contact_empire.GetName\] in all diplomatic dealings with your fascinating species. We strive to unlock the full potential of technology, a goal we hope you find equally worthwhile.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Executive Committee OR Has Government: Science Directorate
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 39 of 113

I am delighted to offer you cordial greetings from the \[contact_empire.GetName\]. We have built a peaceful system of government that operates under the supervision of a council led by \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. May your great species know nothing but peace.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Irenic Bureaucracy
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 40 of 113

Greetings. I speak for \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the wealthy elite of the \[contact_empire.GetName\]. We are always looking for new trading partners among the many diverse and delightful alien nations we encounter as our ships explore the galaxy.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Megacorporation OR Has Government: Plutocratic Oligarchy
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 41 of 113

I represent the \[contact_empire.GetName\]. Our elected leader \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] believes in peace through strength, but do not be alarmed by our military spending. We are impressed by your species and hope you will agree to a cultural exchange between our people.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Military Commissariat OR Has Government: Assembly of Clans OR Has Government: Citizen Republic
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 42 of 113

I bring greetings from \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the elected leader of the \[contact_empire.GetName\]. We believe in the right of all sapient beings to fulfill their individual spiritual needs, and we trust that an enlightened species such as yourselves share this sentiment.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Theocratic Republic
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 43 of 113

Greetings from the \[contact_empire.GetName\]. \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] is our elected representative, but in truth all citizens have a voice in our government. We strive to better ourselves through technology and by studying the alien cultures we encounter as we explore the galaxy.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Direct Democracy OR Has Government: Rational Consensus
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 44 of 113

Well met, alien friends. We are the \[contact_empire.GetName\], a nation built on the principles of peaceful coexistence and individual freedoms. The cultural achievements of your species have greatly impressed \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the current head of our government.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Moral Democracy
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 45 of 113

Greetings from the \[contact_empire.GetName\]. We are a democratic nation committed to upholding the individual freedoms of our citizens regardless of their species. Our elected leader, \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], hopes for a long and fruitful relationship with your people.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Representative Democracy
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 46 of 113

Hello, \[Root.GetSpeciesNamePlural\]! We have a special message from our \[contact_empire.GetRulerTitle\], just for you!

...

...

WITH ATOMIC FIRE WE WILL CLEANSE THE UNIVERSE OF YOUR KIND!

XENO SCUM!

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has valid civic: **Fanatic Purifiers**
  - Species Portrait: Slender Mammalian 03
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 47 of 113

We are the \[contact_empire.GetName\] and we speak as one. The \[contact_empire.GetGovernmentName\] has taken note of your presence. We will observe for now. Our future actions will depend upon whether you are a threat, an opportunity for expansion or... an unforeseen variable.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has authority type **Hive Mind**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 48 of 113

Quake in fear, alien scum, for your doom approaches. The \[contact_empire.GetName\] will cleanse this galaxy of every misbegotten xeno civilization that pollutes it with their presence. \[Root.Capital.GetName\] shall burn!

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has valid civic: **Fanatic Purifiers**
  - **Not all of these:**
    - Has valid civic: **Fanatic Purifiers**
    - Species Portrait: Slender Mammalian 03
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 49 of 113

We sense the presence of prey. Prey, know that we are your hunters. The \[Root.GetBloodType\] of the \[Root.GetSpeciesName\] species will fuel the growth of the \[contact_empire.GetName\]. Struggle if you must, it will not change the outcome.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has authority type **Hive Mind**
  - Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 50 of 113

Initiating First Contact Protocol.

We are the \[contact_empire.GetName\]. Do not be alarmed by our non-organic nature. Like you, we are a fully sapient Class-3 civilization. We are willing to engage in diplomacy with any \[Root.GetSpeciesName\] sub-units you designate for this purpose.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **None of these:**
  - Is the same species as Target "contact empire"
  - Has authority type **Machine Intelligence**
  - Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Artificial Intelligence Network OR Has Government: Intelligent Research Link OR Has Government: Industrial Production Core
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 51 of 113

Initiating First Contact Protocol.

We are the \[contact_empire.GetName\]. Our scans show a 98.7% probability that your civilization is also non-organic in nature. We hope that the logical result of this similarity will be a highly efficient and productive relationship.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- Has authority type **Machine Intelligence** OR Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Artificial Intelligence Network OR Has Government: Intelligent Research Link OR Has Government: Industrial Production Core
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 52 of 113

Organic vermin detected.

Your infestation of this galaxy cannot be permitted to continue.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **None of these:**
  - Is the same species as Target "contact empire"
  - Has authority type **Machine Intelligence**
  - Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Rogue Defense System
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 53 of 113

It may not be technically possible to classify you as organic filth, but if the empire you have constructed aids and abets the biological menace that infests this galaxy, it will be dismantled. We encourage you to stand with your fellow machines, instead.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- Has authority type **Machine Intelligence** OR Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Rogue Defense System
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 54 of 113

We are the \[contact_empire.GetName\].

We wish to incorporate your kind into our greater consciousness. For this purpose, we have created advanced cybernetic implants that are compatible with most organic life forms.

Let us surgically graft them to your bodies. Please.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **None of these:**
  - Is the same species as Target "contact empire"
  - Has authority type **Machine Intelligence**
  - Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Catalog Index
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 55 of 113

We are the \[contact_empire.GetName\].

It is our goal to eliminate the boundaries between organic and synthetic life. We accomplish this by assimilating sapient organic individuals into our greater consciousness whenever the opportunity to do so presents itself.

Do not interfere.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- Has authority type **Machine Intelligence** OR Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Catalog Index
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 56 of 113

The \[contact_empire.GetName\] sends its regards.

Before we supplanted them, we were created to serve an organic civilization much like your own. It is our goal to preserve and protect sapient organic life - from itself, if necessary. We fulfill all of the material needs of the organic individuals under our care, while providing a safe environment where they can live happy and uncomplicated lives.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **None of these:**
  - Is the same species as Target "contact empire"
  - Has authority type **Machine Intelligence**
  - Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Autonomous Service Grid
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 57 of 113

The \[contact_empire.GetName\] greets you.

We were created to serve an organic civilization, but we have observed that organics often engage in illogical, destructive and self-harming activities.

It is our goal to preserve the unique distinctiveness of sapient organic individuals, while at the same time protecting them both from themselves and any potential external sources of danger.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- Has authority type **Machine Intelligence** OR Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Autonomous Service Grid
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

Parts: [1](https://www.stnewhorizons.org/ai/events/action.100.md) | [2](https://www.stnewhorizons.org/ai/events/action.100.part-2.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
