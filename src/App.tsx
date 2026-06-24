import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  AppBar,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Checkbox,
  Chip,
  Container,
  Divider,
  Alert,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  IconButton,
  InputAdornment,
  Link,
  MenuItem,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Toolbar,
  Typography,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { useAppDispatch, useAppSelector } from './hooks'
import {
  checkTest,
  moveSortItem,
  resetTest,
  setMatchingAnswer,
  setSingleAnswer,
  toggleMultipleAnswer,
} from './testSlice'

// Данные сайта

type Activity = 'низкая' | 'средняя' | 'высокая'
type Genre = 'рэп' | 'хип-хоп' | 'альтернативный рэп' | 'трэп'

type Artist = {
  id: string
  name: string
  years: string
  birthYear: number
  genre: Genre
  city: string
  image: string
  link: string
  rating: number
  tracks: number
  albums: number
  activity: Activity
  short: string
  description: string
  facts: string[]
}

const mainArtists: Artist[] = [
  {
    id: 'kai-angel',
    name: 'Kai Angel',
    years: '1997 — н.в.',
    birthYear: 1997,
    genre: 'альтернативный рэп',
    city: 'Брянск',
    image: 'https://i.pinimg.com/474x/b6/3a/be/b63abe4d259340b4400e1f50488362eb.jpg',
    link: 'https://24smi.org/celebrity/375067-kai-angel.html',
    rating: 93,
    tracks: 47,
    albums: 6,
    activity: 'высокая',
    short: 'Российский рэпер и битмейкер с атмосферным звучанием.',
    description:
      'Kai Angel, настоящее имя Дмитрий Ицков, — российский рэпер и битмейкер. В начале карьеры выпускал треки под псевдонимом zavet, а в 2022 году сменил сценическое имя. Его творчество часто выделяется мрачной атмосферой, экспериментальными битами и вниманием к визуальному стилю.',
    facts: ['начинал с англоязычных треков', 'работал под псевдонимом zavet', 'делает акцент на стиле и атмосфере'],
  },
  {
    id: 'macan',
    name: 'Macan',
    years: '2002 — н.в.',
    birthYear: 2002,
    genre: 'рэп',
    city: 'Москва',
    image: 'https://cdnlv.redkassa.ru/live/sitenew/picture/09b6b3f4-ac45-4a13-9dbe-eabae106cae2',
    link: 'https://ru.wikipedia.org/wiki/Macan',
    rating: 96,
    tracks: 55,
    albums: 7,
    activity: 'высокая',
    short: 'Исполнитель, известный темами дворовой романтики и взросления.',
    description:
      'Macan, настоящее имя Андрей Косолапов, — российский рэпер. В песнях часто использует темы дворовой романтики, взросления, личного выбора и отношений. Его стиль легко узнаётся по спокойной подаче и лирическим текстам.',
    facts: ['настоящее имя Андрей Косолапов', 'родился в Москве', 'часто использует лирические темы'],
  },
  {
    id: 'dark-prince',
    name: 'Тёмный принц',
    years: '2005 — н.в.',
    birthYear: 2005,
    genre: 'трэп',
    city: 'Россия',
    image: 'https://images.genius.com/d6b44bd4fb3257b175514fff7ce40166.728x728x1.jpg',
    link: 'https://uznayvse.ru/znamenitosti/biografiya-tyomnyi-prints.html',
    rating: 88,
    tracks: 33,
    albums: 4,
    activity: 'средняя',
    short: 'Исполнитель с мрачной эстетикой и плотным звучанием.',
    description:
      'Тёмный принц — сценический псевдоним Артёма Бондарева. Его стиль связан с мрачной лирикой, плотными битами и атмосферным звучанием. В образе исполнителя важную роль играет визуальная эстетика.',
    facts: ['также известен как darkprinceee', 'использует мрачную эстетику', 'делает акцент на плотном звучании'],
  },
  {
    id: 'scriptonite',
    name: 'Скриптонит',
    years: '1990 — н.в.',
    birthYear: 1990,
    genre: 'хип-хоп',
    city: 'Павлодар',
    image: 'https://avatars.mds.yandex.net/i?id=cb05c76b947ca62f73d24becc3a7dd1e_l-5875861-images-thumbs&n=13',
    link: 'https://ru.wikipedia.org/wiki/%D0%A1%D0%BA%D1%80%D0%B8%D0%BF%D1%82%D0%BE%D0%BD%D0%B8%D1%82',
    rating: 95,
    tracks: 92,
    albums: 9,
    activity: 'высокая',
    short: 'Казахстанский рэпер и музыкальный продюсер с узнаваемой подачей.',
    description:
      'Скриптонит — исполнитель и продюсер, чьё творчество объединяет рэп, хип-хоп, соул и экспериментальное звучание. В учебном проекте он заменяет карточку «Обложка 1».',
    facts: ['заменил Обложку 1', 'есть в галерее', 'открывается по клику на рисунок'],
  },
  {
    id: 'cover-2',
    name: 'Обложка 2',
    years: '2024 — н.в.',
    birthYear: 2024,
    genre: 'хип-хоп',
    city: 'Интернет',
    image: 'https://images.genius.com/37c0b83bc6b2d02efaf6d0a19e587e74.703x703x1.jpg',
    link: '#/',
    rating: 78,
    tracks: 15,
    albums: 2,
    activity: 'средняя',
    short: 'Второй дополнительный элемент галереи.',
    description:
      'Этот элемент используется для демонстрации динамической страницы по клику на рисунок. Он также участвует в таблице, фильтрации, сортировке и диаграмме.',
    facts: ['дополнительная карточка', 'есть в таблице', 'используется на диаграмме'],
  },
]

const additionalArtistNames = [
  'Miyagi', 'Andy Panda', 'Oxxxymiron', 'Noize MC', 'Баста', 'Guf', 'Face', 'Pharaoh', 'Big Baby Tape',
  'Kizaru', 'Morgenshtern', 'Feduk', 'Элджей', 'HammAli', 'Navai', 'Jah Khalib', 'Скалли Милано',
  'Mayot', 'Markul', 'Obladaet', 'Lizer', 'Boulevard Depo', 'ATL', 'Husky', 'Jeembo', 'Loqiemean',
  'Rocket', 'Yanix', 'T-Fest', 'Slava Marlow', 'Sqwoz Bab', 'OG Buda', 'Soda Luv', 'Thrill Pill',
  'Friendly Thug 52 Ngg', '104', 'Truwer', 'Dose', 'Thomas Mraz', 'Anikv', 'ЛСП', 'Грязный Рамирес',
  'Замай', 'Витя АК', 'Каста', 'Кравц', 'ST', 'Loc-Dog'
]

const cities = ['Москва', 'Санкт-Петербург', 'Казань', 'Екатеринбург', 'Уфа', 'Ростов-на-Дону', 'Алматы', 'Павлодар', 'Новосибирск']
const genres: Genre[] = ['рэп', 'хип-хоп', 'альтернативный рэп', 'трэп']
const activities: Activity[] = ['низкая', 'средняя', 'высокая']

const additionalArtists: Artist[] = additionalArtistNames.map((name, index) => {
  const id = name
    .toLowerCase()
    .replace(/ё/g, 'e')
    .replace(/[^a-zа-я0-9]+/gi, '-')
    .replace(/^-|-$/g, '')

  const birthYear = 1980 + (index % 26)
  const genre = genres[index % genres.length]
  const city = cities[index % cities.length]
  const activity = activities[index % activities.length]
  const rating = 64 + (index * 7) % 35

  return {
    id,
    name,
    years: `${birthYear} — н.в.`,
    birthYear,
    genre,
    city,
    image: `https://picsum.photos/seed/${encodeURIComponent(id)}/500/500`,
    link: '#/',
    rating,
    tracks: 18 + (index * 5) % 90,
    albums: 1 + (index % 12),
    activity,
    short: `${name} — исполнитель в учебной базе сайта о рэп-артистах.`,
    description:
      `${name} добавлен в расширенный список исполнителей, чтобы таблица содержала около 50 записей. По этой карточке можно открыть динамическую страницу, а данные участвуют в фильтрации, сортировке и диаграмме.`,
    facts: ['учебная запись', `жанр: ${genre}`, `город: ${city}`],
  }
})

const artists: Artist[] = [...mainArtists, ...additionalArtists]

const galleryImages = [
  { id: 'kai-angel', title: 'Kai Angel', image: artists[0].image, width: 235 },
  { id: 'macan', title: 'Macan', image: artists[1].image, width: 235 },
  { id: 'dark-prince', title: 'Тёмный принц', image: artists[2].image, width: 700 },
  { id: 'scriptonite', title: 'Скриптонит', image: artists[3].image, width: 235 },
  { id: 'cover-2', title: 'Обложка 2', image: artists[4].image, width: 235 },
]

// Простой hash-router без установки react-router-dom

type Route =
  | { page: 'home' }
  | { page: 'table' }
  | { page: 'chart' }
  | { page: 'test' }
  | { page: 'artist'; id: string }

type PageKey = Route['page']

function getRoute(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0]
  const [page, id] = hash.split('/')

  if (page === 'table') return { page: 'table' }
  if (page === 'chart') return { page: 'chart' }
  if (page === 'test') return { page: 'test' }
  if (page === 'artists' && id) return { page: 'artist', id }

  return { page: 'home' }
}

function Navbar({ activePage }: { activePage: PageKey }) {
  const [search, setSearch] = useState('')

  const handleSearch = () => {
    const value = search.trim().toLowerCase()
    if (!value) return

    const artist = artists.find(item =>
      [item.name, item.genre, item.city, item.short].some(field =>
        field.toLowerCase().includes(value),
      ),
    )

    window.location.hash = artist
      ? `#/artists/${artist.id}`
      : `#/table?search=${encodeURIComponent(value)}`
    setSearch('')
  }

  const buttonSx = { fontWeight: 700, borderRadius: 999, px: 2 }

  return (
    <AppBar position="sticky" color="default" elevation={2}>
      <Toolbar sx={{ gap: 1.5, flexWrap: 'wrap', py: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 900, mr: 2 }}>
          Рэперы
        </Typography>

        <Button href="#/" color={activePage === 'home' ? 'primary' : 'inherit'} sx={buttonSx}>
          Главная
        </Button>
        <Button href="#/table" color={activePage === 'table' ? 'primary' : 'inherit'} sx={buttonSx}>
          Таблица
        </Button>
        <Button href="#/chart" color={activePage === 'chart' ? 'primary' : 'inherit'} sx={buttonSx}>
          Диаграмма
        </Button>
        <Button href="#/test" color={activePage === 'test' ? 'primary' : 'inherit'} sx={buttonSx}>
          Тест
        </Button>

        <Box sx={{ flexGrow: 1 }} />

        <TextField
          size="small"
          placeholder="Найти"
          value={search}
          onChange={event => setSearch(event.target.value)}
          onKeyDown={event => {
            if (event.key === 'Enter') handleSearch()
          }}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton aria-label="поиск" onClick={handleSearch} edge="end">
                    <SearchIcon />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
          sx={{ width: { xs: '100%', sm: 240 } }}
        />
      </Toolbar>
    </AppBar>
  )
}

function PageTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <Box sx={{ textAlign: 'center', py: { xs: 3, md: 5 } }}>
      <Typography variant="h3" component="h1" sx={{ fontWeight: 900, mb: 1 }}>
        {title}
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 820, mx: 'auto' }}>
        {subtitle}
      </Typography>
    </Box>
  )
}

function Gallery() {
  return (
    <Box id="gallery" sx={{ px: { xs: 2, md: 5 }, py: 2 }}>
      <Box
        sx={{
          display: 'flex',
          gap: 1.5,
          alignItems: 'stretch',
          justifyContent: 'center',
          overflowX: 'auto',
          pb: 1,
        }}
      >
        {galleryImages.map(item => (
          <Paper
            key={item.id}
            component="a"
            href={`#/artists/${item.id}`}
            elevation={0}
            sx={{
              width: { xs: item.width === 700 ? 520 : 235, md: item.width },
              height: 300,
              flex: '0 0 auto',
              overflow: 'hidden',
              borderRadius: 0,
              bgcolor: '#808080',
              textDecoration: 'none',
              transition: 'transform 0.2s ease',
              '&:hover': { transform: 'translateY(-4px)' },
            }}
          >
            <Box
              component="img"
              src={item.image}
              alt={item.title}
              sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Paper>
        ))}
      </Box>
    </Box>
  )
}

function ArtistCards() {
  return (
    <Container sx={{ pb: 5 }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 3,
        }}
      >
        {artists.slice(0, 3).map(artist => (
          <Card key={artist.id} elevation={0} sx={{ height: '100%', border: 'none', boxShadow: 'none' }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Box
                component="a"
                href={`#/artists/${artist.id}`}
                sx={{ display: 'inline-block', textDecoration: 'none' }}
              >
                <Box
                  component="img"
                  src={artist.image}
                  alt={artist.name}
                  sx={{
                    width: 120,
                    height: 120,
                    objectFit: 'cover',
                    borderRadius: '50%',
                    mb: 2,
                  }}
                />
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>
                {artist.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {artist.years}
              </Typography>
              <Button href={`#/artists/${artist.id}`} variant="contained">
                Подробнее
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  )
}

function BioBlocks() {
  return (
    <Container sx={{ pb: 6 }}>
      <Stack spacing={3}>
        {artists.slice(0, 3).map((artist, index) => (
          <Card
            key={artist.id}
            elevation={0}
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: index % 2 === 0 ? 'row' : 'row-reverse' },
              overflow: 'hidden',
              border: '1px solid #e0e0e0',
              borderRadius: 0,
            }}
          >
            <CardActionArea
              component="a"
              href={`#/artists/${artist.id}`}
              sx={{ width: { xs: '100%', md: 320 }, flexShrink: 0 }}
            >
              <CardMedia
                component="img"
                image={artist.image}
                alt={artist.name}
                sx={{ width: '100%', height: 260, objectFit: 'cover' }}
              />
            </CardActionArea>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                {artist.name}
              </Typography>
              <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8 }}>
                {artist.description}
              </Typography>
              <Link href={`#/artists/${artist.id}`} underline="hover">
                Читать подробнее
              </Link>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Container>
  )
}

function HomePage() {
  return (
    <Box component="main">
      <Gallery />
      <ArtistCards />
      <BioBlocks />
    </Box>
  )
}

// Таблица

type Order = 'asc' | 'desc'
type ColumnId = 'image' | 'name' | 'genre' | 'city' | 'birthYear' | 'tracks' | 'albums' | 'rating' | 'activity'
type SortColumnId = Exclude<ColumnId, 'image'>

type Column = {
  id: ColumnId
  label: string
  sortable?: boolean
  align?: 'left' | 'right' | 'center'
  render: (artist: Artist) => ReactNode
}

const columns: Column[] = [
  {
    id: 'image',
    label: 'Фото',
    render: artist => (
      <Box component="a" href={`#/artists/${artist.id}`} sx={{ display: 'inline-flex' }}>
        <Box component="img" src={artist.image} alt={artist.name} sx={{ width: 82, height: 56, objectFit: 'cover' }} />
      </Box>
    ),
  },
  { id: 'name', label: 'Исполнитель', sortable: true, render: artist => <strong>{artist.name}</strong> },
  { id: 'genre', label: 'Жанр', sortable: true, render: artist => artist.genre },
  { id: 'city', label: 'Город', sortable: true, render: artist => artist.city },
  { id: 'birthYear', label: 'Год', sortable: true, align: 'right', render: artist => artist.birthYear },
  { id: 'tracks', label: 'Треки', sortable: true, align: 'right', render: artist => artist.tracks },
  { id: 'albums', label: 'Альбомы', sortable: true, align: 'right', render: artist => artist.albums },
  { id: 'rating', label: 'Рейтинг', sortable: true, align: 'right', render: artist => `${artist.rating}%` },
  { id: 'activity', label: 'Активность', sortable: true, render: artist => <Chip size="small" label={artist.activity} /> },
]

const activityScore: Record<Activity, number> = { низкая: 1, средняя: 2, высокая: 3 }

function getSortValue(artist: Artist, orderBy: SortColumnId): string | number {
  if (orderBy === 'activity') return activityScore[artist.activity]
  return artist[orderBy]
}

function TablePage() {
  const params = new URLSearchParams(window.location.hash.split('?')[1] ?? '')
  const [query, setQuery] = useState(params.get('search') ?? '')
  const [genreFilter, setGenreFilter] = useState('all')
  const [cityFilter, setCityFilter] = useState('all')
  const [order, setOrder] = useState<Order>('asc')
  const [orderBy, setOrderBy] = useState<SortColumnId>('name')
  const [visibleColumns, setVisibleColumns] = useState<Record<ColumnId, boolean>>({
    image: true,
    name: true,
    genre: true,
    city: true,
    birthYear: true,
    tracks: true,
    albums: true,
    rating: true,
    activity: true,
  })

  const genreOptions = useMemo(() => Array.from(new Set(artists.map(artist => artist.genre))).sort(), [])
  const cityOptions = useMemo(() => Array.from(new Set(artists.map(artist => artist.city))).sort(), [])

  const filteredArtists = useMemo(() => {
    const value = query.trim().toLowerCase()

    return artists
      .filter(artist => genreFilter === 'all' || artist.genre === genreFilter)
      .filter(artist => cityFilter === 'all' || artist.city === cityFilter)
      .filter(artist => {
        if (!value) return true
        return [artist.name, artist.genre, artist.city, artist.short, artist.description, ...artist.facts]
          .some(field => field.toLowerCase().includes(value))
      })
      .sort((first, second) => {
        const a = getSortValue(first, orderBy)
        const b = getSortValue(second, orderBy)
        const result = typeof a === 'number' && typeof b === 'number'
          ? a - b
          : String(a).localeCompare(String(b), 'ru')
        return order === 'asc' ? result : -result
      })
  }, [cityFilter, genreFilter, order, orderBy, query])

  const visibleCount = Object.values(visibleColumns).filter(Boolean).length
  const shownColumns = columns.filter(column => visibleColumns[column.id])

  const toggleColumn = (id: ColumnId) => {
    setVisibleColumns(current => {
      if (current[id] && visibleCount <= 1) return current
      return { ...current, [id]: !current[id] }
    })
  }

  const handleSort = (id: SortColumnId) => {
    const isAsc = orderBy === id && order === 'asc'
    setOrder(isAsc ? 'desc' : 'asc')
    setOrderBy(id)
  }

  return (
    <Container sx={{ py: 3 }}>
      <PageTitle
        title="Таблица исполнителей"
        subtitle="На этой странице есть фильтрация, сортировка и управление выводом столбцов. По клику на фото открывается динамическая страница."
      />

      <Paper sx={{ p: 2, mb: 3 }} variant="outlined">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr 1fr' }, gap: 2 }}>
          <TextField
            fullWidth
            label="Поиск"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Исполнитель, жанр, город..."
          />
          <TextField fullWidth select label="Жанр" value={genreFilter} onChange={event => setGenreFilter(event.target.value)}>
            <MenuItem value="all">Все</MenuItem>
            {genreOptions.map(genre => <MenuItem key={genre} value={genre}>{genre}</MenuItem>)}
          </TextField>
          <TextField fullWidth select label="Город" value={cityFilter} onChange={event => setCityFilter(event.target.value)}>
            <MenuItem value="all">Все</MenuItem>
            {cityOptions.map(city => <MenuItem key={city} value={city}>{city}</MenuItem>)}
          </TextField>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1 }}>
          Управление столбцами
        </Typography>
        <FormGroup row>
          {columns.map(column => (
            <FormControlLabel
              key={column.id}
              control={
                <Checkbox
                  checked={visibleColumns[column.id]}
                  onChange={() => toggleColumn(column.id)}
                  disabled={visibleColumns[column.id] && visibleCount <= 1}
                />
              }
              label={column.label}
            />
          ))}
        </FormGroup>
      </Paper>

      <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
        Найдено записей: <strong>{filteredArtists.length}</strong>
      </Typography>

      <TableContainer component={Paper} variant="outlined">
        <Table>
          <TableHead>
            <TableRow>
              {shownColumns.map(column => (
                <TableCell key={column.id} align={column.align ?? 'left'} sx={{ fontWeight: 800 }}>
                  {column.sortable ? (
                    <TableSortLabel
                      active={orderBy === column.id}
                      direction={orderBy === column.id ? order : 'asc'}
                      onClick={() => handleSort(column.id as SortColumnId)}
                    >
                      {column.label}
                    </TableSortLabel>
                  ) : column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredArtists.map(artist => (
              <TableRow key={artist.id} hover>
                {shownColumns.map(column => (
                  <TableCell key={column.id} align={column.align ?? 'left'}>
                    {column.render(artist)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
            {!filteredArtists.length && (
              <TableRow>
                <TableCell colSpan={shownColumns.length} align="center" sx={{ py: 5 }}>
                  Ничего не найдено.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  )
}

function ArtistPage({ id }: { id: string }) {
  const artist = artists.find(item => item.id === id)

  if (!artist) {
    return (
      <Container sx={{ py: 6 }}>
        <PageTitle title="Страница не найдена" subtitle="Такого исполнителя нет в списке." />
        <Button href="#/" variant="contained">На главную</Button>
      </Container>
    )
  }

  const stats = [
    { label: 'Годы', value: artist.years },
    { label: 'Год рождения', value: artist.birthYear },
    { label: 'Жанр', value: artist.genre },
    { label: 'Город', value: artist.city },
    { label: 'Треки', value: artist.tracks },
    { label: 'Альбомы', value: artist.albums },
    { label: 'Рейтинг', value: `${artist.rating}%` },
  ]

  return (
    <Box component="main">
      <Box
        sx={{
          minHeight: { xs: 380, md: 520 },
          display: 'flex',
          alignItems: 'flex-end',
          backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.8)), url(${artist.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#fff',
        }}
      >
        <Container sx={{ py: { xs: 5, md: 7 } }}>
          <Chip label="Динамическая страница" sx={{ bgcolor: 'rgba(255,255,255,0.92)', mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 900, mb: 1 }}>
            {artist.name}
          </Typography>
          <Typography variant="h6" sx={{ maxWidth: 720 }}>
            {artist.short}
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 4 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.4fr 0.8fr' }, gap: 3 }}>
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h4" sx={{ fontWeight: 900, mb: 2 }}>
              Описание
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 3 }}>
              {artist.description}
            </Typography>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1 }}>
              Факты
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              {artist.facts.map(fact => <Chip key={fact} label={fact} color="primary" variant="outlined" />)}
            </Stack>
          </Paper>

          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 900, mb: 2 }}>
              Характеристики
            </Typography>
            <Stack spacing={1.5}>
              {stats.map(stat => (
                <Box key={stat.label} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <Typography color="text.secondary">{stat.label}</Typography>
                  <Typography sx={{ fontWeight: 800, textAlign: 'right' }}>{stat.value}</Typography>
                </Box>
              ))}
            </Stack>
            <Divider sx={{ my: 3 }} />
            <Stack spacing={1}>
              <Button fullWidth variant="contained" href="#/table">К таблице</Button>
              <Button fullWidth variant="outlined" href="#/chart">К диаграмме</Button>
              <Button fullWidth variant="text" component={Link} href={artist.link} target="_blank">
                Внешняя ссылка
              </Button>
            </Stack>
          </Paper>
        </Box>
      </Container>
    </Box>
  )
}

function ChartPage() {
  const sorted = [...artists].sort((a, b) => b.rating - a.rating)
  const maxRating = Math.max(...sorted.map(artist => artist.rating))
  const genreStats = Array.from(new Set(artists.map(artist => artist.genre)))
    .map(genre => ({ genre, count: artists.filter(artist => artist.genre === genre).length }))
    .sort((a, b) => b.count - a.count)

  return (
    <Container sx={{ py: 3 }}>
      <PageTitle
        title="Диаграмма"
        subtitle="Страница с диаграммой сделана средствами MUI: показан рейтинг исполнителей и распределение записей по жанрам."
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.5fr 1fr' }, gap: 3 }}>
        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 900, mb: 3 }}>
            Рейтинг исполнителей
          </Typography>
          <Stack spacing={2}>
            {sorted.map(artist => (
              <Box key={artist.id}>
                <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                  <Button href={`#/artists/${artist.id}`} sx={{ px: 0, justifyContent: 'flex-start' }}>
                    {artist.name}
                  </Button>
                  <Typography sx={{ fontWeight: 800 }}>{artist.rating}%</Typography>
                </Stack>
                <Box sx={{ height: 18, bgcolor: 'grey.200', borderRadius: 999, overflow: 'hidden' }}>
                  <Box sx={{ width: `${(artist.rating / maxRating) * 100}%`, height: '100%', bgcolor: 'primary.main' }} />
                </Box>
              </Box>
            ))}
          </Stack>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 900, mb: 3 }}>
            Записи по жанрам
          </Typography>
          <Stack spacing={2}>
            {genreStats.map(item => (
              <Box key={item.genre}>
                <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography>{item.genre}</Typography>
                  <Typography sx={{ fontWeight: 800 }}>{item.count}</Typography>
                </Stack>
                <Box sx={{ height: 14, bgcolor: 'grey.200', borderRadius: 999, overflow: 'hidden' }}>
                  <Box sx={{ width: `${(item.count / artists.length) * 100}%`, height: '100%', bgcolor: 'success.main' }} />
                </Box>
              </Box>
            ))}
          </Stack>
        </Paper>
      </Box>
    </Container>
  )
}

// Тест с Redux-хранилищем

const singleOptions = ['Андрей Косолапов', 'Дмитрий Ицков', 'Адиль Жалелов', 'Мирон Фёдоров']
const multipleGenreOptions = ['рэп', 'хип-хоп', 'рок', 'трэп', 'джаз']
const matchingArtists = ['Kai Angel', 'Macan', 'Скриптонит']
const matchingCities = ['Брянск', 'Москва', 'Павлодар', 'Казань']
const sortCorrectOrder = ['Скриптонит', 'Kai Angel', 'Macan', 'Тёмный принц']
const factOptions = ['начинал с англоязычных треков', 'родился в Павлодаре', 'работал под псевдонимом zavet', 'настоящее имя Андрей Косолапов']

function arraysEqual(first: string[], second: string[]) {
  return first.length === second.length && first.every(item => second.includes(item))
}

function TestPage() {
  const dispatch = useAppDispatch()
  const { answers, checked } = useAppSelector(state => state.test)

  const results = [
    answers.q1 === 'Андрей Косолапов',
    arraysEqual(answers.q2, ['рэп', 'хип-хоп', 'трэп']),
    answers.q3['Kai Angel'] === 'Брянск'
      && answers.q3['Macan'] === 'Москва'
      && answers.q3['Скриптонит'] === 'Павлодар',
    answers.q4.join('|') === sortCorrectOrder.join('|'),
    answers.q5 === 'Павлодар',
    arraysEqual(answers.q6, ['начинал с англоязычных треков', 'работал под псевдонимом zavet']),
  ]
  const score = results.filter(Boolean).length

  const resultColor = (isCorrect: boolean) => checked ? (isCorrect ? 'success.main' : 'error.main') : 'text.secondary'

  return (
    <Container sx={{ py: 3 }}>
      <PageTitle
        title="Тест по рэп-исполнителям"
        subtitle="Страница создана с использованием React, TypeScript, MUI и Redux-хранилища. Ответы сохраняются в Redux, а результат считается после нажатия кнопки проверки."
      />

      {checked && (
        <Alert severity={score >= 5 ? 'success' : score >= 3 ? 'warning' : 'error'} sx={{ mb: 3 }}>
          Ваш результат: {score} из 6.
        </Alert>
      )}

      <Stack spacing={3}>
        <Paper variant="outlined" sx={{ p: 3 }}>
          <FormControl>
            <FormLabel sx={{ fontWeight: 900, mb: 1 }}>
              1. Выбор одного варианта: настоящее имя Macan?
            </FormLabel>
            <RadioGroup
              value={answers.q1}
              onChange={event => dispatch(setSingleAnswer({ question: 'q1', value: event.target.value }))}
            >
              {singleOptions.map(option => (
                <FormControlLabel key={option} value={option} control={<Radio />} label={option} />
              ))}
            </RadioGroup>
          </FormControl>
          {checked && <Typography sx={{ mt: 1, color: resultColor(results[0]) }}>{results[0] ? 'Верно' : 'Неверно'}</Typography>}
        </Paper>

        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography sx={{ fontWeight: 900, mb: 1 }}>
            2. Выбор нескольких вариантов: какие жанры есть в таблице сайта?
          </Typography>
          <FormGroup>
            {multipleGenreOptions.map(option => (
              <FormControlLabel
                key={option}
                control={
                  <Checkbox
                    checked={answers.q2.includes(option)}
                    onChange={() => dispatch(toggleMultipleAnswer({ question: 'q2', value: option }))}
                  />
                }
                label={option}
              />
            ))}
          </FormGroup>
          {checked && <Typography sx={{ mt: 1, color: resultColor(results[1]) }}>{results[1] ? 'Верно' : 'Неверно'}</Typography>}
        </Paper>

        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography sx={{ fontWeight: 900, mb: 2 }}>
            3. Сопоставление: соедините исполнителя и город.
          </Typography>
          <Stack spacing={2}>
            {matchingArtists.map(artist => (
              <TextField
                key={artist}
                select
                label={artist}
                value={answers.q3[artist] ?? ''}
                onChange={event => dispatch(setMatchingAnswer({ artist, city: event.target.value }))}
                sx={{ maxWidth: 360 }}
              >
                {matchingCities.map(city => <MenuItem key={city} value={city}>{city}</MenuItem>)}
              </TextField>
            ))}
          </Stack>
          {checked && <Typography sx={{ mt: 2, color: resultColor(results[2]) }}>{results[2] ? 'Верно' : 'Неверно'}</Typography>}
        </Paper>

        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography sx={{ fontWeight: 900, mb: 2 }}>
            4. Сортировка: расположите артистов от самого старшего к самому младшему.
          </Typography>
          <Stack spacing={1.5}>
            {answers.q4.map((artist, index) => (
              <Paper key={artist} variant="outlined" sx={{ p: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography sx={{ fontWeight: 800, minWidth: 32 }}>{index + 1}.</Typography>
                <Typography sx={{ flexGrow: 1 }}>{artist}</Typography>
                <Button size="small" disabled={index === 0} onClick={() => dispatch(moveSortItem({ index, direction: 'up' }))}>
                  ↑
                </Button>
                <Button size="small" disabled={index === answers.q4.length - 1} onClick={() => dispatch(moveSortItem({ index, direction: 'down' }))}>
                  ↓
                </Button>
              </Paper>
            ))}
          </Stack>
          {checked && <Typography sx={{ mt: 2, color: resultColor(results[3]) }}>{results[3] ? 'Верно' : 'Неверно'}</Typography>}
        </Paper>

        <Paper variant="outlined" sx={{ p: 3 }}>
          <FormControl>
            <FormLabel sx={{ fontWeight: 900, mb: 1 }}>
              5. Выбор одного варианта: из какого города Скриптонит?
            </FormLabel>
            <RadioGroup
              value={answers.q5}
              onChange={event => dispatch(setSingleAnswer({ question: 'q5', value: event.target.value }))}
            >
              {['Москва', 'Павлодар', 'Брянск', 'Уфа'].map(option => (
                <FormControlLabel key={option} value={option} control={<Radio />} label={option} />
              ))}
            </RadioGroup>
          </FormControl>
          {checked && <Typography sx={{ mt: 1, color: resultColor(results[4]) }}>{results[4] ? 'Верно' : 'Неверно'}</Typography>}
        </Paper>

        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography sx={{ fontWeight: 900, mb: 1 }}>
            6. Выбор нескольких вариантов: какие факты относятся к Kai Angel?
          </Typography>
          <FormGroup>
            {factOptions.map(option => (
              <FormControlLabel
                key={option}
                control={
                  <Checkbox
                    checked={answers.q6.includes(option)}
                    onChange={() => dispatch(toggleMultipleAnswer({ question: 'q6', value: option }))}
                  />
                }
                label={option}
              />
            ))}
          </FormGroup>
          {checked && <Typography sx={{ mt: 1, color: resultColor(results[5]) }}>{results[5] ? 'Верно' : 'Неверно'}</Typography>}
        </Paper>
      </Stack>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 3 }}>
        <Button variant="contained" size="large" onClick={() => dispatch(checkTest())}>
          Проверить тест
        </Button>
        <Button variant="outlined" size="large" onClick={() => dispatch(resetTest())}>
          Сбросить ответы
        </Button>
      </Stack>
    </Container>
  )
}

function Footer() {
  return (
    <Box id="footer" component="footer" sx={{ textAlign: 'center', py: 2, mt: 4, borderTop: '1px solid #e0e0e0' }}>
      <Typography variant="body2" color="text.secondary">
        Им Владислав Б9123-02.03.03тп. 2025 г.
      </Typography>
    </Box>
  )
}

export default function App() {
  const [route, setRoute] = useState<Route>(getRoute)

  useEffect(() => {
    const handleHashChange = () => setRoute(getRoute())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [route])

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#fff' }}>
      <Navbar activePage={route.page} />
      {route.page === 'home' && <HomePage />}
      {route.page === 'table' && <TablePage />}
      {route.page === 'chart' && <ChartPage />}
      {route.page === 'test' && <TestPage />}
      {route.page === 'artist' && <ArtistPage id={route.id} />}
      <Footer />
    </Box>
  )
}
