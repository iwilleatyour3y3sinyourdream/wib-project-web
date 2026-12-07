import { RetroPanel } from '../retro-panel/retro-panel';

export function ActivityArchive({ activities = [] }: { activities?: Array<{ title: string; description: string }> }) {
  if (activities.length === 0) {
    return <RetroPanel><h2>Belum ada dokumentasi kegiatan</h2><p>Arsip ini akan menampilkan kegiatan nyata setelah catatan dan materi kegiatannya tersedia.</p></RetroPanel>;
  }
  return <div className="activity-list">{activities.map((activity) => <RetroPanel key={activity.title}><h2>{activity.title}</h2><p>{activity.description}</p></RetroPanel>)}</div>;
}
