/**
 * Vapaiden lähtöjen kuvat (Hero 25.12.2026). Samat kuvat kuin retkikaupassa (laplandactivities, data/kauppaKuvat.ts), pienennetty 960 px:iin,
 * ei uutta rajausta. Avain on retken tunnus (shared/tanaan/retket.ts). Eri mittaisina myytävä retki käyttää samaa kuvaa, koska siitä on
 * vain yksi kortti. Tekijät näkyvät sivun lopun kuvaluettelossa.
 */
export interface DeparturePhoto {
  src: string; width: number; height: number;
  title: string; author: string; license: string; licenseUrl: string; fileUrl: string;
  cropped?: boolean;
  /** CSS object-position kortin rajaukselle. */
  pos?: string;
}

const LIC = {
  by2: ['CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/'],
  by3: ['CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/'],
  sa2: ['CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0/'],
  sa3: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'],
  sa4: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'],
} as const;

const kuva = (id: string, height: number, title: string, author: string, l: keyof typeof LIC, yli: { cropped?: boolean; pos?: string } = {}): DeparturePhoto => ({
  src: `/images/lahto-${id}.webp`, width: 960, height, title, author, license: LIC[l][0], licenseUrl: LIC[l][1],
  fileUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(title.replace(/ /g, '_'))}`, ...yli,
});

const TIMO = 'Timo Newton-Syms';
const TRIENKE = 'Markus Trienke';
const XIMONIC = 'Ximonic (Simo Räsänen)';

export const DEPARTURE_PHOTOS: Record<string, DeparturePhoto> = {
  '437502': kuva('437502', 640, 'Saija 2014-114-0 (16041888765).jpg', TRIENKE, 'sa2'),
  '654057': kuva('654057', 640, 'Pallas Huskys In Action (25914044840).jpg', TRIENKE, 'sa2'),
  '1107156': kuva('1107156', 720, 'Husky Ride (5316250698).jpg', TIMO, 'sa2', { pos: 'center 43%' }),
  '1107191': kuva('1107191', 640, 'Nopsa is taking a rest after the long journey (16719652219).jpg', TRIENKE, 'sa2'),
  '673126': kuva('673126', 640, 'Saija 2014-111-0 (16041175522).jpg', TRIENKE, 'sa2'),
  '300556': kuva('300556', 640, 'Reindeer farm, Inari, Suomi - Finland 2013-03-10 g.jpg', 'Manfred Werner - Tsui', 'sa3', { pos: 'center 41%' }),
  '1106609': kuva('1106609', 640, 'Lammintupa (6971776977).jpg', TIMO, 'sa2'),
  '509765': kuva('509765', 512, 'Snowmobiles (12525089445).jpg', TIMO, 'sa2'),
  '1107299': kuva('1107299', 640, 'Lammintupa (6634013461).jpg', TIMO, 'sa2'),
  '96006': kuva('96006', 640, 'Inari, Suomi - Finland 2013-03-10 Inarijärvi snowmobile d.jpg', 'Manfred Werner - Tsui', 'sa3', { pos: 'center 53%' }),
  '1120706': kuva('1120706', 640, 'Slightly swirly northern lights bands above Vuopajanniemi, Inari, Lapland, Finland, 2018 March.jpg', XIMONIC, 'sa4'),
  '672280': kuva('672280', 640, 'Northern lights bands with gentle rays above Vuopajanniemi, Inari, Lapland, Finland, 2018 March.jpg', XIMONIC, 'sa4'),
  '1134130': kuva('1134130', 640, 'Aurore boréale à Saariselkä, Laponie 2019 (47258682101).jpg', 'Nicolas Buffler', 'sa2'),
  '97047': kuva('97047', 640, 'Snowshoers Lumikengillä IMG 4606 C.JPG', 'Anneli Salo', 'sa3', { pos: 'center 41%' }),
  '195392': kuva('195392', 632, 'Ice fishing on Pyhäjärvi, Iitti, april 2004 - panoramio.jpg', 'Risto Varhe', 'by3'),
  '486232': kuva('486232', 616, 'Kuusamo, Finland - 49626670452.jpg', 'Ninara', 'by2'),
  '495459': kuva('495459', 720, 'Ice road saimaa.JPG', 'Becca8383', 'sa3'),
  '349531': kuva('349531', 540, 'Korouoma Canyon, Lapland 06.jpg', 'Ninara', 'by2', { cropped: true }),
};
DEPARTURE_PHOTOS['1107170'] = DEPARTURE_PHOTOS['1107156'];
DEPARTURE_PHOTOS['1103626'] = DEPARTURE_PHOTOS['1107299'];
