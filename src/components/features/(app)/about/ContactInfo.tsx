import { RadioInfo } from "@/types/app";
import {
  ActionIcon,
  Group,
  Paper,
  Stack,
  ThemeIcon,
  Title,
  Text,
} from "@mantine/core";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

function ContactItem({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <Group gap="sm" c="dimmed">
      <ThemeIcon variant="transparent" color="primary" size="sm">
        {icon}
      </ThemeIcon>
      <Text size="sm">{text}</Text>
    </Group>
  );
}

function SocialButton({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <ActionIcon
      variant="gradient"
      gradient={{ from: "primary", to: "blue.5" }}
      size="xl"
      radius="md"
      aria-label={label}
    >
      {icon}
    </ActionIcon>
  );
}

interface ContactInfoProps {
  radioInfo: RadioInfo;
}

export function ContactInfo({ radioInfo }: ContactInfoProps) {
  return (
    <>
      <Stack gap="md">
        <Title order={2}>
          Contato
        </Title>
        <Paper p="lg" radius="lg" withBorder shadow="sm">
          <Stack>
            <ContactItem
              icon={<MapPin size={18} />}
              text={radioInfo.contactAddress ?? ""}
            />
            <ContactItem
              icon={<Phone size={18} />}
              text={radioInfo.contactPhone ?? ""}
            />
            <ContactItem
              icon={<Mail size={18} />}
              text={radioInfo.contactEmail ?? ""}
            />
          </Stack>
        </Paper>
      </Stack>

      <Stack gap="md" mt="md">
        <Title order={2}>
          Redes Sociais
        </Title>
        <Group>
          {radioInfo.socialInstagram && (
            <SocialButton icon={<Instagram size={20} />} label="Instagram" />
          )}
          {radioInfo.socialFacebook && (
            <SocialButton icon={<Facebook size={20} />} label="Facebook" />
          )}
          {radioInfo.socialTwitter && (
            <SocialButton icon={<Twitter size={20} />} label="Twitter" />
          )}
        </Group>
      </Stack>
    </>
  );
}
