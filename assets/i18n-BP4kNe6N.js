(function() {
    let e = document.createElement(`link`).relList;
    if (e && e.supports && e.supports(`modulepreload`)) return;
    for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
    new MutationObserver(e => {
        for (let t of e)
            if (t.type === `childList`)
                for (let e of t.addedNodes) e.tagName === `LINK` && e.rel === `modulepreload` && n(e)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function t(e) {
        let t = {};
        return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), t.credentials = e.crossOrigin === `use-credentials` ? `include` : e.crossOrigin === `anonymous` ? `omit` : `same-origin`, t
    }

    function n(e) {
        if (e.ep) return;
        e.ep = !0;
        let n = t(e);
        fetch(e.href, n)
    } 
})(); 
var e = {
        couple: {
            groom: {
                km: `អ៊ូ ឌីណា`,
                en: `Ou Dina`,
                initialKm: `ណ`,
                initialEn: `N`
            },
            bride: {
                km: `សឿន ស្រីពេជ្រ`,
                en: `Soeun Sreypech`,
                initialKm: `ព`,
                initialEn: `P`
            }
        },
        families: {
            groom: {
                father: {
                    km: `លោក អ៊ូ តាំងអ៊ាវ`,
                    en: `Mr. Ou TangIav`
                },
                mother: {
                    km: `លោកស្រី កឹម គឹមហ៊ាន`,
                    en: `Mrs. Koem Kimhean`
                }
            },
            bride: {
                father: {
                    km: `លោក សែត សឿន`,
                    en: `Mr. Seat Soeun`
                },
                mother: {
                    km: `លោកស្រី ស វី`,
                    en: `Mrs. Sar Vy`
                }
            }
        },
        date: `2027-01-20T17:00:00+07:00`,
        timeIsPlaceholder: !1,
        dateIsPlaceholder: !1,
        lunar: {
            km: `ត្រូវនឹងថ្ងៃពុធ ១៣កើត ខែបុស្ស ឆ្នាំមមី អដ្ឋស័ក ព.ស.២៥៧០`,
            en: `13th waxing day of Pos, Year of the Horse, B.E. 2570`
        },
        venue: {
            name: {
                km: `គេហដ្ឋានខាងស្រី`,
                en: `The Bride’s House`
            },
            address: {
                km: `ភូមិទំនប់ សង្កាត់រការក្រៅ ក្រុងដូនកែវ ខេត្តតាកែវ`,
                en: `Tumnob Village, Roka Krau Commune, Doun Kaev District, Takeo Province`
            },
            lat: 10.963444,
            lng: 104.766167,
            mapsUrl: `https://www.google.com/maps/search/?api=1&query=10.963444,104.766167`,
            note: {
                km: ``,
                en: ``
            }
        },
        contacts: [{ 
            label: `068 229 009`,
            tel: `+855968229009`
        }, {
            label: `010 241 991`,  
            tel: `+85510241991`
        }],
        programme: [{
            km: `កម្មវិធីថ្ងៃទី១ ថ្ងៃអង្គារ ទី១៩ ខែមករា ឆ្នាំ២០២៧`,
            en: `Day 1 · Tuesday 19 January 2027`,
            rows: [{
                t: `02:30`,
                pkm: `រសៀល`,
                pen: `PM`,
                km: `ពិធីក្រុងពាលី`,
                en: `Sen Krong Peali — offering to the guardian spirits`
            }, {
                t: `03:30`,
                pkm: `រសៀល`,
                pen: `PM`,
                km: `ពិធីសូត្រមន្តចំរើនព្រះបរិត្ត`,
                en: `Monks chant the blessing (Soth Mon)`
            }, {
                t: `04:30`,
                pkm: `ល្ងាច`,
                pen: `PM`,
                km: `ពិធីជុំពេលា និងជាវខាន់ស្លា`,
                en: `Chum Pelea and Chav Khan Sla ceremonies`
            }, {
                t: `05:00`,
                pkm: `ល្ងាច`,
                pen: `PM`,
                km: `អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលល្ងាច`,
                en: `Dinner for honoured guests`
            }, {
                t: `07:00`,
                pkm: `យប់`,
                pen: `PM`,
                km: `ពិធីបុកល័ក្ខ`,
                en: `Bok Leak ceremony`
            }]
        }, {
            km: `កម្មវិធីថ្ងៃទី២ ថ្ងៃពុធ ទី២០ ខែមករា ឆ្នាំ២០២៧`,
            en: `Day 2 · Wednesday 20 January 2027`,
            rows: [{
                t: `07:00`,
                pkm: `ព្រឹក`,
                pen: `AM`,
                km: `ពិធីហែរជំនូន (ហែរកំណត់)`,
                en: `Hae Chamnoun — the traditional wedding gift procession`
            }, {
                t: `08:00`,
                pkm: `ព្រឹក`,
                pen: `AM`,
                km: `ពិធីពិសាស្លាកំណត់ និងពិធីបំពាក់ចិញ្ចៀន`,
                en: `Traditional Sla ceremony and exchange of rings`
            }, {
                t: `09:00`,
                pkm: `ព្រឹក`,
                pen: `AM`,
                km: `ពិធីកាត់សក់បង្កក់សិរី កូនប្រុស កូនស្រី`,
                en: `Kat Sak — hair-cutting blessing for the bride and groom`
            }, {
                t: `10:45`,
                pkm: `ព្រឹក`,
                pen: `AM`,
                km: `ពិធីសំពះពេលា សំពះផ្ទឹម ពិធីបង្វិលពពិល សែនចងដៃ`,
                en: `Sampeah Pelea, Sampeah Ptem, Bongvil Popil and wrist-tying ceremony`
            }, {
                t: `12:00`,
                pkm: `ថ្ងៃត្រង់`,
                pen: `PM`,
                km: `អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារថ្ងៃត្រង់`,
                en: `Lunch for honoured guests`
            }, {
                t: `05:00`,
                pkm: `ល្ងាច`,
                pen: `PM`,
                km: `សូមភ្ញៀវកិត្តិយសចូលរួមពិសាភោជនាហារ`,
                en: `Dinner reception for honoured guests`,
                main: !0
            }]
        }],

        gift: {
            enabled: !0,
            accounts: [{
                side: {
                    km: `មាស ភក្ដី`,
                    en: `Meas Pheakdey`
                },
                bank: `KHQR`,
                name: `មាស ភក្ដី`,
                qr: `/gift/khqr.webp`
            }, {
                side: {
                    km: `មាស ភក្ដី`,
                    en: `Meas Pheakdey`
                },
                bank: `ABA PAY`,
                name: `PHEKEDEY MEAS`,
                qr: `/gift/aba.webp`
            }]
        },
        music: `../audio/អប្សរលើដី.mp3`,
        siteUrl: `    `
    },
    t = {
        km: {
            kicker: `សិរីមង្គលអាពាហ៍ពិពាហ៍`,
            cardHonor: `មានកិត្តិយសសូមគោរពអញ្ជើញ`,
            cardBody: `ឯកឧត្តម អ្នកឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា និង ប្រិយមិត្តអញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យសិរីសួស្តី ជ័យមង្គលក្នុង ពិធីរៀបអាពាហ៍ពិពាហ៍ កូនប្រុស-ស្រី របស់យើងខ្ញុំ`,
            cardSon: `កូនប្រុសនាម`,
            cardDaughter: `កូនស្រីនាម`,
            cardWhen: `ពិសាភោជនាហារប្រព្រឹត្តនៅ ថ្ងៃពុធ ១៣កើត ខែបុស្ស ឆ្នាំមមី អដ្ឋស័ក ព.ស. ២៥៧០ ត្រូវនឹងថ្ងៃ ទី២០ ខែមករា ឆ្នាំ២០២៧ វេលាម៉ោង ០៥:០០ ល្ងាច ស្ថិតនៅគេហដ្ឋានខាងស្រី ភូមិទំនប់ សង្កាត់រការក្រៅ ក្រុងដូនកែវ ខេត្តតាកែវ ដោយមេត្រីភាព។ សូមអរគុណ!`,
            programmeCardTitle: `កម្មវិធីសិរីមង្គលអាពាហ៍ពិពាហ៍`,
            timeWord: `ម៉ោង`,
            contactTitle: `លេខម្ចាស់កម្មវិធីការ`,
            mapKicker: `ផែនទីទៅកាន់ទីកន្លែង`,
            houseLabel: `ផ្ទះកម្មវិធី`,
            inviteTo: `សូមគោរពអញ្ជើញ`,
            guestFallback: `ភ្ញៀវកិត្តិយស`,
            tapSeal: `សូមចុចលើត្រា ដើម្បីបើកធៀបការ`,
            rsvp: `ឆ្លើយតប`,
            wordsKicker: `លិខិតគោរពអញ្ជើញ`,
            wordsTitle: `យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ`,
            wordsBody: `ឯកឧត្តម លោកឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា និងប្រិយមិត្តទាំងអស់ អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យសិរីសួស្តីមង្គល ក្នុងពិធីអាពាហ៍ពិពាហ៍ របស់កូនប្រុស កូនស្រី របស់យើងខ្ញុំ។`,
            wordsThanks: `វត្តមានដ៏ឧត្តុង្គឧត្តមរបស់លោកអ្នក គឺជាកិត្តិយសដ៏ខ្ពង់ខ្ពស់សម្រាប់គ្រួសារយើងខ្ញុំ។`,
            groomLabel: `កូនកំលោះ`,
            groomParents: `មាតាបិតាកូនកំលោះ`,
            brideParents: `មាតាបិតាកូនក្រមុំ`,
            brideLabel: `កូនក្រមុំ`,
            sonOf: `កូនប្រុសរបស់`,
            daughterOf: `កូនស្រីរបស់`,
            and: `និង`,
            coupleKicker: `កូនកំលោះ និង កូនក្រមុំ`,
            countdownKicker: `រាប់ថយក្រោយ ឆ្ពោះទៅថ្ងៃមង្គល`,
            weddingDay: `ថ្ងៃសិរីមង្គលអាពាហ៍ពិពាហ៍`,
            days: `ថ្ងៃ`,
            hours: `ម៉ោង`,
            minutes: `នាទី`,
            seconds: `វិនាទី`,
            today: `ថ្ងៃនេះ ជាថ្ងៃមង្គលការ`,
            blessing: `សូមឱ្យគូស្វាមីភរិយាថ្មី ជួបតែសេចក្តីសុខ សុភមង្គល និងស្រឡាញ់គ្នារហូតដល់ចាស់ជរា`,
            programmeKicker: `កម្មវិធី`,
            programmeTitle: `លំដាប់ពិធី`,
            storyKicker: `ពីពេលព្រឹក ដល់ពេលល្ងាច`,
            storyTitle: `ដំណើររឿងនៃស្នេហ៍`,
            storyHint: `រំកិលដើម្បីទស្សនា`,
            pondKicker: `ក្រោមពន្លឺភ្លើងទៀន`,
            pondLine: `សូមប៉ះលើផ្ទៃទឹក ដើម្បីបណ្ដែតប្រទីបក្ដីប្រាថ្នា`,
            venueKicker: `ទីកន្លែងប្រារព្ធពិធី`,
            openMap: `បើកផែនទី Google`,
            addCalendar: `កត់ចំណាំក្នុងប្រតិទិន`,
            rsvpKicker: `ឆ្លើយតប`,
            rsvpTitle: `តើលោកអ្នកអាចចូលរួមបានទេ?`,
            name: `ឈ្មោះ`,
            attending: `ការចូលរួម`,
            yes: `ចូលរួម`,
            no: `មិនអាចចូលរួម`,
            guests: `ចំនួនភ្ញៀវ`,
            side: `ភ្ញៀវខាង`,
            sideGroom: `កូនកំលោះ`,
            sideBride: `កូនក្រមុំ`,
            message: `ពាក្យជូនពរ`,
            send: `ផ្ញើ`,
            sending: `កំពុងផ្ញើ…`,
            thanksRsvp: `អរគុណ! ក្តីប្រាថ្នារបស់លោកអ្នកកំពុងបណ្តែតទៅដល់គូស្វាមីភរិយា`,
            wishesTitle: `ពាក្យជូនពរ`,
            wishesEmpty: `សូមក្លាយជាអ្នកដំបូងដែលជូនពរ`,
            giftKicker: `ចំណងដៃ`,
            giftToggle: `បង្ហាញព័ត៌មានចំណងដៃ`,
            giftNote: `វត្តមានរបស់លោកអ្នក គឺជាកាដូដ៏មានតម្លៃបំផុត។ សម្រាប់អ្នកដែលមិនអាចអញ្ជើញមកបាន អាចផ្ញើចំណងដៃតាមរយៈ KHQR។`,
            copy: `ចម្លង`,
            copied: `បានចម្លង`,
            thanks: `សូមអរគុណ`,
            thanksLine: `សូមថ្លែងអំណរគុណ យ៉ាងជ្រៀលជ្រៅចំពោះការអញ្ជើញ ចូលរួមជាភ្ញៀវកិត្តិយស ក្នុងពិធីអាពាហ៍ពិពាហ៍ របស់យើងខ្ញុំ។ សូមគោរពជូនពរឱ្យមានសេចក្តីសុខ សុភមង្គល គ្រប់ពេលវេលាកុំបីឃ្លៀងឃ្លាតឡើយ។`,
            share: `ចែករំលែក`,
            dateTbc: `* កាលបរិច្ឆេទកំពុងរង់ចាំការបញ្ជាក់`,
            music: `តន្ត្រី`,
            galleryKicker: `វិចិត្រសាល`,
            weddingInvitation: `The Wedding Invitation`,
            dayLabel: `ថ្ងៃ`,
            dateLabel: `ទី`,
            monthLabel: `ខែ`,
            yearLabel: `ឆ្នាំ`,
            scrollOpen: `សូមរំកិលចុះ ដើម្បីទស្សនាធៀបការ`,
            shareVia: `ផ្ញើតាម`,
            copyLinkSmall: `ចម្លង`,
            copyLink: `តំណភ្ជាប់`,
            shareKicker: `ចែករំលែកធៀបការ`,
            galleryTitle: `អនុស្សាវរីយ៍មុនថ្ងៃមង្គល`,
            location: `ទីតាំង`,
            viewGallery: `ទស្សនារូបភាព`
        },
        en: {
            kicker: `We’re getting married`,
            cardHonor: `Request the Honor of Your Presence`,
            cardBody: `on the Auspicious Occasion of the Wedding Reception of our Children`,
            cardSon: `Our son`,
            cardDaughter: `Our daughter`,
            cardWhen: `Which will be held on Wednesday, 20th January 2027, at 5:00 pm, at The Bride’s House, Tumnob Village, Roka Krau Commune, Doun Kaev District, Takeo Province. (Please see the map)Thank you!`,
            programmeCardTitle: `The Wedding Ceremonies`,
            timeWord: ``,
            contactTitle: `Host contact numbers`,
            mapKicker: `Map to the venue`,
            houseLabel: `Wedding house`,
            inviteTo: `With honour, we invite`,
            guestFallback: `our honoured guest`,
            tapSeal: `Tap the seal to open the invitation`,
            rsvp: `Kindly respond`,
            wordsKicker: `A formal invitation`,
            wordsTitle: `Together with our families`,
            wordsBody: `We respectfully request the honour of your presence, as guests of honour, to bestow your auspicious blessings upon the marriage of our son and daughter.`,
            wordsThanks: `Your presence would be the greatest honour to our families.`,
            groomLabel: `The groom`,
            groomParents: `Parents of the groom`,
            brideParents: `Parents of the bride`,
            brideLabel: `The bride`,
            sonOf: `Son of`,
            daughterOf: `Daughter of`,
            and: `&`,
            coupleKicker: `The groom & the bride`,
            countdownKicker: `Counting down to the day`,
            weddingDay: `Wedding Day`,
            days: `Days`,
            hours: `Hours`,
            minutes: `Minutes`,
            seconds: `Seconds`,
            today: `Today is the wedding day`,
            blessing: `May the new couple be blessed with happiness, harmony and a love that grows old together`,
            programmeKicker: `Programme`,
            programmeTitle: `Order of ceremonies`,
            storyKicker: `From morning to evening`,
            storyTitle: `The journey of our love`,
            storyHint: `Scroll to explore`,
            pondKicker: `Under the candlelight`,
            pondLine: `Touch the water to float a lantern of wishes`,
            venueKicker: `The venue`,
            openMap: `Open Google Maps`,
            addCalendar: `Save to calendar`,
            rsvpKicker: `RSVP`,
            rsvpTitle: `Will you join us?`,
            name: `Your name`,
            attending: `Attendance`,
            yes: `Joyfully attending`,
            no: `Regretfully decline`,
            guests: `Guests`,
            side: `Guest of the`,
            sideGroom: `Groom`,
            sideBride: `Bride`,
            message: `Your blessing`,
            send: `Send`,
            sending: `Sending…`,
            thanksRsvp: `Thank you! Your wish is floating to the couple`,
            wishesTitle: `Blessings`,
            wishesEmpty: `Be the first to send a blessing`,
            giftKicker: `Wedding gift`,
            giftToggle: `Show gift details`,
            giftNote: `Your presence is the most precious gift. For those who cannot join us, a gift can be sent via KHQR.`,
            copy: `Copy`,
            copied: `Copied`,
            thanks: `Thank you`,
            thanksLine: `We would like to express our deepest gratitude for honoring us with your presence at our wedding ceremony. May you be blessed with happiness, peace, and prosperity at all times, now and forever.`,
            share: `Share`,
            dateTbc: `* Date to be confirmed`,
            music: `Music`,
            galleryKicker: `Gallery`,
            weddingInvitation: `The Wedding Invitation`,
            dayLabel: `Day`,
            dateLabel: `Date`,
            monthLabel: `Month`,
            yearLabel: `Year`,
            scrollOpen: `Scroll to view the invitation`,
            shareVia: `Share via`,
            copyLinkSmall: `Copy`,
            copyLink: `the link`,
            shareKicker: `Share the invitation`,
            galleryTitle: `Memories before the vows`,
            location: `Location`,
            viewGallery: `View gallery`
        }
    },
    n = [`០`, `១`, `២`, `៣`, `៤`, `៥`, `៦`, `៧`, `៨`, `៩`],
    r = e => String(e).replace(/[0-9]/g, e => n[e]),
    i = [`មករា`, `កុម្ភៈ`, `មីនា`, `មេសា`, `ឧសភា`, `មិថុនា`, `កក្កដា`, `សីហា`, `កញ្ញា`, `តុលា`, `វិច្ឆិកា`, `ធ្នូ`],
    a = [`អាទិត្យ`, `ច័ន្ទ`, `អង្គារ`, `ពុធ`, `ព្រហស្បតិ៍`, `សុក្រ`, `សៅរ៍`];

function o(e) {
    let t = new Date(e),
        n = new Date(t.getTime() + (420 + t.getTimezoneOffset()) * 6e4);
    return {
        y: n.getFullYear(),
        m: n.getMonth(),
        day: n.getDate(),
        wd: n.getDay(),
        h: n.getHours(),
        min: n.getMinutes()
    }
}

function s(e, t) {
    let n = o(e);
    if (t === `km`) return {
        weekday: `ថ្ងៃ${a[n.wd]}`,
        date: `ទី${r(n.day)} ខែ${i[n.m]} ឆ្នាំ${r(n.y)}`,
        time: `ម៉ោង ${r((n.h+11)%12+1)}:${r(String(n.min).padStart(2,`0`))} ${n.h<12?`ព្រឹក`:n.h===12?`ថ្ងៃត្រង់`:n.h<16?`រសៀល`:n.h<19?`ល្ងាច`:`យប់`}`,
        short: `${r(String(n.day).padStart(2,`0`))} · ${r(String(n.m+1).padStart(2,`0`))} · ${r(n.y)}`,
        weekdayShort: a[n.wd],
        day: r(String(n.day).padStart(2, `0`)),
        month: i[n.m],
        year: r(n.y) 
    };
    let s = new Date(Date.UTC(n.y, n.m, n.day));
    return {
        weekday: s.toLocaleDateString(`en-GB`, {
            weekday: `long`,
            timeZone: `UTC`
        }),
        date: s.toLocaleDateString(`en-GB`, {
            day: `numeric`,
            month: `long`,
            year: `numeric`,
            timeZone: `UTC`
        }),
        time: `${(n.h+11)%12+1}:${String(n.min).padStart(2,`0`)} ${n.h<12?`AM`:`PM`}`,
        short: `${String(n.day).padStart(2,`0`)} · ${String(n.m+1).padStart(2,`0`)} · ${n.y}`,
        weekdayShort: s.toLocaleDateString(`en-GB`, {
            weekday: `short`,
            timeZone: `UTC`
        }),
        day: String(n.day).padStart(2, `0`),
        month: s.toLocaleDateString(`en-GB`, {
            month: `short`,
            timeZone: `UTC`
        }),
        year: String(n.y)
    }
}
export {
    e as i, r as n, t as r, s as t
};