"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit, Eye, EyeOff, Boxes, Hash, Plus } from "lucide-react";
import { Type, SubType } from "../types";

interface TypesSubTypesGridProps {
  types: Type[];
  subTypes: SubType[];
  showDeletedTypes: boolean;
  showDeletedSubTypes: boolean;
  onToggleShowDeletedTypes: () => void;
  onToggleShowDeletedSubTypes: () => void;
  onEditType: (type: Type) => void;
  onToggleTypeStatus: (id: number, isActive: boolean) => void;
  onEditSubType: (subType: SubType) => void;
  onToggleSubTypeStatus: (id: number, isActive: boolean) => void;
  onAddType: () => void;
  onAddSubType: () => void;
}

export default function TypesSubTypesGrid({
  types,
  subTypes,
  showDeletedTypes,
  showDeletedSubTypes,
  onToggleShowDeletedTypes,
  onToggleShowDeletedSubTypes,
  onEditType,
  onToggleTypeStatus,
  onEditSubType,
  onToggleSubTypeStatus,
  onAddType,
  onAddSubType,
}: TypesSubTypesGridProps) {
  const activeTypes = types.filter((t) => !t.deleted_at);
  const deletedTypes = types.filter((t) => t.deleted_at);
  const displayTypes = showDeletedTypes ? deletedTypes : activeTypes;

  const activeSubTypes = subTypes.filter((st) => !st.deleted_at);
  const deletedSubTypes = subTypes.filter((st) => st.deleted_at);
  const displaySubTypes = showDeletedSubTypes
    ? deletedSubTypes
    : activeSubTypes;

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: 0.2,
      },
    },
  };

  const TypeCard = ({ type, index }: { type: Type; index: number }) => {
    const isActive = !type.deleted_at;
    const relatedSubTypes = subTypes.filter(
      (st) => st.type_id === type.id && !st.deleted_at
    );

    return (
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        layout
        transition={{ delay: index * 0.05 }}
        whileHover={{ y: -2 }}
        className="group"
      >
        <Card className="bg-white/80 border-purple-200 hover:bg-white/90 transition-all duration-300 shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <Boxes className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <CardTitle className="text-gray-800 text-lg">
                    {type.name}
                  </CardTitle>
                  <p className="text-gray-600 text-sm">
                    {relatedSubTypes.length} sub kategori
                  </p>
                </div>
              </div>
              <Badge
                className={
                  isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }
              >
                {isActive ? "Aktif" : "Dihapus"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <Switch
                checked={isActive}
                onCheckedChange={() => onToggleTypeStatus(type.id, isActive)}
                className="data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-red-500"
              />
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/20"
                  onClick={() => onEditType(type)}
                >
                  <Edit className="w-4 h-4" />
                </Button>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  const SubTypeCard = ({
    subType,
    index,
  }: {
    subType: SubType;
    index: number;
  }) => {
    const isActive = !subType.deleted_at;
    const parentType = types.find((t) => t.id === subType.type_id);

    return (
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        layout
        transition={{ delay: index * 0.05 }}
        whileHover={{ y: -2 }}
        className="group"
      >
        <Card className="bg-white/80 border-purple-200 hover:bg-white/90 transition-all duration-300 shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <Hash className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <CardTitle className="text-gray-800 text-lg">
                    {subType.name}
                  </CardTitle>
                  <p className="text-gray-600 text-sm">
                    {parentType?.name || "Tanpa induk"}
                  </p>
                </div>
              </div>
              <Badge
                className={
                  isActive
                    ? "bg-purple-500/20 text-purple-300"
                    : "bg-red-500/20 text-red-300"
                }
              >
                {isActive ? "Aktif" : "Dihapus"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <Switch
                checked={isActive}
                onCheckedChange={() =>
                  onToggleSubTypeStatus(subType.id, isActive)
                }
                className="data-[state=checked]:bg-purple-500 data-[state=unchecked]:bg-red-500"
              />
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/20"
                  onClick={() => onEditSubType(subType)}
                >
                  <Edit className="w-4 h-4" />
                </Button>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Types Section */}
      <motion.div
        className="bg-white/80 backdrop-blur-xl border border-purple-200/50 rounded-2xl overflow-hidden shadow-lg"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="p-6 border-b border-purple-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                <Boxes className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  Kategori
                </h3>
                <p className="text-gray-600 text-sm">
                  {displayTypes.length} kategori{" "}
                  {showDeletedTypes ? "dihapus" : "aktif"}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="sm"
                  onClick={onAddType}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Tambah
                </Button>
              </motion.div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleShowDeletedTypes}
                className="text-gray-600 hover:text-purple-600 hover:bg-purple-50"
              >
                {showDeletedTypes ? (
                  <Eye className="w-4 h-4" />
                ) : (
                  <EyeOff className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </div>

        <div className="p-6 max-h-96 overflow-y-auto">
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {displayTypes.map((type, index) => (
                <TypeCard key={type.id} type={type} index={index} />
              ))}
            </AnimatePresence>

            {displayTypes.length === 0 && (
              <motion.div
                className="text-center py-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Boxes className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">
                  {showDeletedTypes
                    ? "Tidak ada kategori yang dihapus"
                    : "Tidak ada kategori"}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>

      {/* SubTypes Section */}
      <motion.div
        className="bg-white/80 backdrop-blur-xl border border-purple-200/50 rounded-2xl overflow-hidden shadow-lg"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="p-6 border-b border-purple-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                <Hash className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  Sub Kategori
                </h3>
                <p className="text-gray-600 text-sm">
                  {displaySubTypes.length} sub kategori{" "}
                  {showDeletedSubTypes ? "dihapus" : "aktif"}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="sm"
                  onClick={onAddSubType}
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Tambah
                </Button>
              </motion.div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleShowDeletedSubTypes}
                className="text-gray-600 hover:text-purple-600 hover:bg-purple-50"
              >
                {showDeletedSubTypes ? (
                  <Eye className="w-4 h-4" />
                ) : (
                  <EyeOff className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </div>

        <div className="p-6 max-h-96 overflow-y-auto">
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {displaySubTypes.map((subType, index) => (
                <SubTypeCard key={subType.id} subType={subType} index={index} />
              ))}
            </AnimatePresence>

            {displaySubTypes.length === 0 && (
              <motion.div
                className="text-center py-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Hash className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">
                  {showDeletedSubTypes
                    ? "Tidak ada sub kategori yang dihapus"
                    : "Tidak ada sub kategori"}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
