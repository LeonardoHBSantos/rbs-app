// "use client";

// import {
//   Title,
//   Stack,
//   Button,
//   Table,
//   Group,
//   ActionIcon,
//   Text,
//   Badge,
//   Paper,
// } from "@mantine/core";
// import { IconEdit, IconTrash, IconPlus } from "@tabler/icons-react";
// import Link from "next/link";
// import { useTransition } from "react";
// import { modals } from "@mantine/modals";
// import { Live } from "@/types/app";
// // import { deleteLive } from "@/app/(admin)/admin/lives/actions";
// import { EmptyState, toast } from "@/components/ui";
// import { Video } from "lucide-react";

// function DeleteLiveButton({ live }: { live: Live }) {
//   const [isPending, startTransition] = useTransition();
//   const openDeleteModal = () =>
//     modals.openConfirmModal({
//       title: "Confirmar Exclusão",
//       centered: true,
//       children: (
//         <Text size="sm">Tem certeza que quer deletar {live.title}?</Text>
//       ),
//       labels: { confirm: "Deletar", cancel: "Cancelar" },
//       confirmProps: { color: "red", radius: "sm" },
//       cancelProps: { radius: "sm" },
//       onConfirm: () => {
//         startTransition(async () => {
//           const result = await deleteLive(live.id, live.thumbnailUrl);
//           if (result.success) {
//             toast.success("Live deletada com sucesso!");
//           } else {
//             toast.error("Erro ao deletar live");
//           }
//         });
//       },
//     });

//   return (
//     <ActionIcon
//       variant="light"
//       color="red"
//       radius="sm"
//       size="lg"
//       onClick={openDeleteModal}
//       loading={isPending}
//     >
//       <IconTrash size={18} />
//     </ActionIcon>
//   );
// }

// export function LiveListClient({ lives }: { lives: Live[] }) {
//   return (
//     <Stack gap="lg">
//       <Group justify="space-between" align="center">
//         <Title order={2}>Gerenciar Lives</Title>
//         <Button
//           component={Link}
//           href="/admin/lives/new"
//           leftSection={<IconPlus size={18} />}
//           radius="sm"
//         >
//           Agendar Nova Live
//         </Button>
//       </Group>

//       {lives.length === 0 ? (
//         <Paper p="xl" radius="md" withBorder shadow="sm">
//           <EmptyState
//             icon={Video}
//             title="Nenhuma live agendada"
//             description="Agende lives para transmitir ao vivo no YouTube."
//           />
//         </Paper>
//       ) : (
//         <Paper radius="md" withBorder style={{ overflow: "hidden" }}>
//           <Table highlightOnHover>
//             <Table.Thead>
//               <Table.Tr>
//                 <Table.Th>Título</Table.Th>
//                 <Table.Th>Status</Table.Th>
//                 <Table.Th>Data Agendada</Table.Th>
//                 <Table.Th>Host</Table.Th>
//                 <Table.Th />
//               </Table.Tr>
//             </Table.Thead>
//             <Table.Tbody>
//               {lives.map((live) => (
//                 <Table.Tr key={live.id}>
//                   <Table.Td>
//                     <Text fw={500} size="sm">{live.title}</Text>
//                   </Table.Td>
//                   <Table.Td>
//                     <Badge
//                       radius="sm"
//                       variant="light"
//                       color={
//                         live.status === "live"
//                           ? "red"
//                           : live.status === "scheduled"
//                           ? "blue"
//                           : "gray"
//                       }
//                     >
//                       {live.status === "live"
//                         ? "Ao Vivo"
//                         : live.status === "scheduled"
//                         ? "Agendada"
//                         : "Encerrada"}
//                     </Badge>
//                   </Table.Td>
//                   <Table.Td>
//                     <Text size="sm">
//                       {live.scheduledFor
//                         ? new Date(live.scheduledFor).toLocaleString("pt-BR")
//                         : "N/D"}
//                     </Text>
//                   </Table.Td>
//                   <Table.Td>
//                     <Text size="sm">{live.hostName || "N/D"}</Text>
//                   </Table.Td>
//                   <Table.Td>
//                     <Group gap="xs" justify="flex-end">
//                       <ActionIcon
//                         component={Link}
//                         href={`/admin/lives/${live.id}/edit`}
//                         variant="light"
//                         radius="sm"
//                         size="lg"
//                       >
//                         <IconEdit size={18} />
//                       </ActionIcon>
//                       <DeleteLiveButton live={live} />
//                     </Group>
//                   </Table.Td>
//                 </Table.Tr>
//               ))}
//             </Table.Tbody>
//           </Table>
//         </Paper>
//       )}
//     </Stack>
//   );
// }
