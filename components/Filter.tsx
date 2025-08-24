import { View, Text, FlatList, TouchableOpacity, Platform } from "react-native";
import { Category } from "@/type";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import cn from "clsx";

const Filter = ({
                    categories,
                    selectedCategory,
                }: {
    categories: Category[];
    selectedCategory?: string;
}) => {
    const [active, setActive] = useState(selectedCategory || "");

    useEffect(() => {
        setActive(selectedCategory || "");
    }, [selectedCategory]);

    const handlePress = (id: string) => {
        setActive(id);

        if (id === "all") router.setParams({ category: undefined });
        else router.setParams({ category: id });
    };

    const filterData: (Category | { $id: string; name: string })[] = categories
        ? [{ $id: "all", name: "All" }, ...categories]
        : [{ $id: "all", name: "All" }];

    return (
        <FlatList
            data={filterData}
            keyExtractor={(item) => item.$id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="gap-x-2 pb-3"
            renderItem={({ item }) => (
                <TouchableOpacity
                    key={item.$id}
                    className={cn(
                        "filter",
                        active === item.$id ? "bg-amber-500" : "bg-white"
                    )}
                    style={
                        Platform.OS === "android"
                            ? { elevation: 5, shadowColor: "#878787" }
                            : {}
                    }
                    onPress={() => handlePress(item.$id)}
                >
                    <Text
                        className={cn(
                            "body-medium",
                            active === item.$id ? "text-white" : "text-gray-600"
                        )}
                    >
                        {item.name}
                    </Text>
                </TouchableOpacity>
            )}
        />
    );
};

export default Filter;