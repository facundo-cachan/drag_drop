import { Text, View } from "@/components";

const PageOperador = async ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  const { id } = await params

  return (
    <View>
      <Text>Operador: {id}</Text>
    </View>
  )
}

export default PageOperador
